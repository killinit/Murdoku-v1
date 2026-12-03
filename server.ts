import { GoogleGenAI, Type } from '@google/genai';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { generateProceduralPuzzle } from './src/data/puzzleGenerator';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory cloud store for Leaderboard & Active Sessions
const globalLeaderboard: Array<{
  id: string;
  username: string;
  score: number;
  timeSeconds: number;
  era: string;
  difficulty: string;
  date: string;
  avatar: string;
}> = [
  { id: 'lb-1', username: 'PoirotMaster', score: 1450, timeSeconds: 84, era: 'poirot', difficulty: 'Hard (5x5)', date: '2026-07-24', avatar: '🕵️' },
  { id: 'lb-2', username: 'SherlockHolmes', score: 1320, timeSeconds: 98, era: 'sherlock', difficulty: 'Medium (4x4)', date: '2026-07-25', avatar: '🔍' },
  { id: 'lb-3', username: 'CyberSleuth99', score: 1210, timeSeconds: 112, era: 'modern', difficulty: 'Hard (5x5)', date: '2026-07-25', avatar: '💻' },
  { id: 'lb-4', username: 'AgathaFan', score: 1100, timeSeconds: 125, era: 'poirot', difficulty: 'Medium (4x4)', date: '2026-07-23', avatar: '🖋️' },
  { id: 'lb-5', username: 'RetroGamer90', score: 950, timeSeconds: 140, era: 'retro90s', difficulty: 'Easy (4x4)', date: '2026-07-25', avatar: '👾' }
];

const cloudSessions: Record<string, any> = {};

// Helper: Get initialized Gemini Client
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET Leaderboard
app.get('/api/leaderboard', (req, res) => {
  const sorted = [...globalLeaderboard].sort((a, b) => b.score - a.score);
  res.json({ leaderboard: sorted.slice(0, 50) });
});

// POST Leaderboard Entry
app.post('/api/leaderboard', (req, res) => {
  const { username, score, timeSeconds, era, difficulty, avatar } = req.body;
  if (!username || typeof score !== 'number') {
    return res.status(400).json({ error: 'Invalid leaderboard payload' });
  }

  const entry = {
    id: `lb-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    username: username.slice(0, 20),
    score,
    timeSeconds: timeSeconds || 0,
    era: era || 'poirot',
    difficulty: difficulty || 'Medium',
    date: new Date().toISOString().split('T')[0],
    avatar: avatar || '🕵️'
  };

  globalLeaderboard.push(entry);
  res.json({ success: true, entry });
});

// Cloud Progress Saving Session
app.get('/api/session/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const sessionData = cloudSessions[sessionId];
  if (!sessionData) {
    return res.status(404).json({ error: 'Session not found' });
  }
  res.json({ session: sessionData });
});

app.post('/api/session', (req, res) => {
  const { sessionId, gameData } = req.body;
  if (!sessionId || !gameData) {
    return res.status(400).json({ error: 'Invalid session payload' });
  }
  cloudSessions[sessionId] = {
    ...gameData,
    updatedAt: new Date().toISOString()
  };
  res.json({ success: true, sessionId });
});

// Floor Plan Generator System Prompt Framework
const MURDOKU_SYSTEM_PROMPT = `Act as an expert mystery writer and game master for "Murdoku".
Murdoku to popularna gra logiczna autorstwa Manuela Garanda, łącząca mechanikę Sudoku (rozmieszczanie obiektów na siatce) z klasycznymi zagadkami detektywistycznymi (jak w grze Murdle czy Cluedo). Celem gry jest prawidłowe rozmieszczenie podejrzanych na planie miejsca zbrodni, odnalezienie ciała ofiary oraz wskazanie mordercy.

Oto szczegółowy opis zasad i mechaniki rozgrywki:
1. Elementy planszy i zagadki
Siatka (Mapa miejsca zbrodni): Gra toczy się na kwadratowej siatce (np. 4x4 w prostszych wersjach, większej w trudniejszych).
Wizualizacja otoczenia: Każde pole siatki zawiera konkretny element graficzny – mebel (łóżko, krzesło), roślinę, obiekt (stół, okno) lub zwierzę. Siatka podzielona jest również na osobne pokoje / strefy.
Lista postaci: Każda sprawa definiuje grupę podejrzanych (np. 3-5 osób) oraz jedną ofiarę.

2. Główne zasady logiczne (Zasada Sudoku)
Jedna osoba na wiersz i kolumnę: Podobnie jak cyfry w Sudoku, dwie osoby nie mogą znajdować się w tym samym wierszu ani w tej samej kolumnie. Jeśli przypiszesz postać do danego pola, cała kolumna i wiersz zostają zablokowane dla innych osób.
Wskazówki geometryczne i pozycyjne: Wskazówki często opisują relacje przestrzenne, np. "Osoba A była dwa rzędy na północ od osoby B" lub "Osoba C stała na zachód od osoby D". Pozwala to na eliminację skrajnych rzędów lub kolumn dla poszczególnych podejrzanych.
Wskazówki dotyczące otoczenia: Zdania typu "Aaron stał na łóżku" lub "Bruno był jedyną osobą siedzącą na krześle" nakazują powiązanie postaci z konkretnymi grafikami na mapie.

3. Rola ofiary i mordercy
Pozycja ofiary: Ofiara zajmuje ostatnie wolne miejsce na siatce, które pozostaje po prawidłowym rozmieszczeniu wszystkich żyjących podejrzanych.
Tożsamość mordercy: Mordercą jest ta osoba, która według wskazówek znajdowała się w tym samym pomieszczeniu/strefie co ofiara, aby móc dokonać zbrodni (często kluczowa wskazówka mówi, że morderca i ofiara byli w tym samym pokoju sami).

4. Globalne zasady i ograniczenia strefowe
W miarę wzrostu poziomu trudności wprowadzane są reguły specjalne, np.:
"Żaden pokój nie mógł być pusty" – w każdej wydzielonej strefie musi znaleźć się co najmniej jedna osoba (wliczając ofiarę).
"W danym pomieszczeniu mogła przebywać maksymalnie określona liczba ludzi".
Liczenie elementów: Wszystkie wskazówki ilościowe (np. "w pokoju z parzystą liczbą krzeseł") biorą pod uwagę ostateczną pozycję ofiary jako pełnoprawnego uczestnika zdarzenia.

Jak efektywnie notować? (Metoda rozwiązywania)
Gracze na krawędziach siatki wpisują litery imion podejrzanych, by kontrolować zajęte wiersze i kolumny. Na samej mapie stosuje się system oznaczania:
Mała litera w rogu pola: Oznacza, że dana osoba może tam być (jedna z opcji).
Duża litera: Oznacza, że tylko ta jedna osoba pasuje do danego pola.
Krzyżyk (X): Wykluczenie pola dla danej postaci lub całkowite wyczyszczenie pola, jeśli nikt nie może na nim stać.
Zagadki mają tylko jedno poprawne, całkowicie logiczne rozwiązanie i nie wymagają strzelania ani zgadywania.

EXMAPLE Scenario:
📦 1. Konfiguracja Zagadki: „Morderstwo w Kawiarni”
Miejsce Zbrodni (Siatka 4x4):
Siatka składa się z 16 pól (4 wiersze: R1-R4, 4 kolumny: C1-C4). Cały obszar podzielony jest na 2 pokoje:
Sala Główna (lewe 2 kolumny: C1, C2) – znajdują się tu stoły.
Zaplecze (prawe 2 kolumny: C3, C4) – znajdują się tu okna.
Podejrzani i Ofiara:
Podejrzani (3 osoby): Austin, Oliver, Charlene.
Ofiara (1 osoba): Ciało znajduje się w ostatnim wolnym polu.

📜 2. Zebrane Wskazówki
Zasada Sudoku: Żadne dwie osoby nie mogą znajdować się w tym samym wierszu ani w tej samej kolumnie.
Austin: Stał w Sali Głównej, bezpośrednio obok stołu.
Charlene: Stała na Zapleczu, bezpośrednio przed oknem.
Oliver: Stał dokładnie w tym samym wierszu co Charlene, ale w kolumnie numer 1.

🕵️♂️ 3. Rozwiązanie Krok po Kroku
Krok 1: Analiza pozycji Olivera
Wskazówka 4 mówi wprost: Oliver jest w kolumnie 1.
Wskazówka 4 mówi też, że dzieli wiersz z Charlene. Wiemy, że Charlene jest na Zapleczu (kolumny 3 lub 4).
Na podstawie mapy kawiarni sprawdzamy, w którym wierszu kolumny 1 wolne jest pole (załóżmy, że wolne i pasujące logicznie jest pole Wiersz 2, Kolumna 1).
Wynik: Oliver znajduje się na polu (R2, C1).
Efekt Sudoku: Blokujemy cały wiersz 2 i kolumnę 1 dla innych osób.

Krok 2: Analiza pozycji Charlene
Wiemy, że Charlene dzieli wiersz z Oliverem (Wiersz 2), ale jest na Zapleczu (C3 lub C4).
Patrzymy na mapę: w Wierszu 2 na Zapleczu, okno znajduje się dokładnie na polu Wiersz 2, Kolumna 3.
Wynik: Charlene znajduje się na polu (R2, C3).
Efekt Sudoku: Wiersz 2 był już zablokowany, teraz blokujemy dodatkowo kolumnę 3.

Krok 3: Analiza pozycji Austina
Austin musi być w Sali Głównej (C1 lub C2) obok stołu.
Kolumna 1 (C1) i Wiersz 2 (R2) są już zablokowane przez Olivera i Charlene. Austinowi zostaje kolumna 2 (C2) oraz wiersze 1, 3 lub 4.
Patrzymy na mapę: stół w kolumnie 2 znajduje się w Wierszu 4.
Wynik: Austin znajduje się na polu (R4, C2).
Efekt Sudoku: Blokujemy wiersz 4 i kolumnę 2.

Krok 4: Odnalezienie Ofiary
Mamy rozmieszczonych wszystkich żyjących podejrzanych:
Oliver: (R2, C1)
Charlene: (R2, C3)
Austin: (R4, C2)
Szukamy pola, które nie zostało zablokowane przez żaden wiersz ani kolumnę podejrzanych. Jedynym całkowicie wolnym wierszem jest Wiersz 1, a wolną kolumną – Kolumna 4.
Wynik: Ofiara znajduje się na polu (R1, C4).

🎯 4. Finał: Kto jest mordercą?
Ofiara leży na polu (R1, C4) – to pole należy do Zaplecza (kolumny C3 i C4).
Mordercą jest osoba, która w momencie zbrodni przebywała w tym samym pomieszczeniu (strefie) co ofiara.
Sprawdzamy nasze pozycje: Austin i Oliver byli w Sali Głównej. Charlene była na Zapleczu (R2, C3).
Werdykt: Mordercą jest Charlene! 🫵🕵️♂️`;

// AI Procedural Case Generator
app.post('/api/generate-game', async (req, res) => {
  try {
    const {
      era = 'poirot',
      size = 4,
      language = 'en',
      customPrompt = '',
      difficulty = 1,
      suspectCount,
      avatarStyle = 'preset12'
    } = req.body;

    // 1. Generate base procedural board with mathematical guaranteed solution
    const board = generateProceduralPuzzle(era, size, language, customPrompt, difficulty, suspectCount, avatarStyle);

    // 2. Enhance narrative & clues using Gemini if API key exists
    const ai = getGeminiAI();
    if (ai) {
      try {
        const prompt = `
The Era setting is: ${era} (${customPrompt ? `Custom Theme: ${customPrompt}` : 'Classic murder mystery'}).
Grid size: ${size}x${size}.
Victim name: ${board.suspects.find(s => s.id === board.victimId)?.name}.
Murderer name: ${board.suspects.find(s => s.id === board.murdererId)?.name}.
Suspects present: ${board.suspects.map(s => `${s.letter}: ${s.name}`).join(', ')}.
Rooms in scene: ${board.rooms.map(r => r.name).join(', ')}.

Generate a dramatic mystery narrative strictly in language "${language}" in valid JSON format matching this schema:
{
  "title": "A short mysterious case title",
  "synopsis": "A 2-sentence gripping mystery synopsis set in the era",
  "victimStory": "A 2-sentence crime scene report describing how the victim was found",
  "resolution": "A 2-sentence dramatic revelation when the murderer is unmasked",
  "interrogationQuotes": {
    "suspect-A": "A nervous alibi quote from suspect A",
    "suspect-B": "A defensive quote from suspect B"
  }
}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: {
            systemInstruction: MURDOKU_SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                synopsis: { type: Type.STRING },
                victimStory: { type: Type.STRING },
                resolution: { type: Type.STRING },
                interrogationQuotes: {
                  type: Type.OBJECT,
                  description: 'Map of suspect ID to quote'
                }
              },
              required: ['title', 'synopsis', 'victimStory', 'resolution']
            }
          }
        });

        if (response.text) {
          const aiData = JSON.parse(response.text.trim());
          if (aiData.title) board.narrative.title = aiData.title;
          if (aiData.synopsis) board.narrative.synopsis = aiData.synopsis;
          if (aiData.victimStory) board.narrative.victimStory = aiData.victimStory;
          if (aiData.resolution) board.narrative.resolution = aiData.resolution;
          if (aiData.interrogationQuotes) {
            board.narrative.interrogationQuotes = aiData.interrogationQuotes;
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini enhancement warning:', geminiErr);
      }
    }

    res.json({ board });
  } catch (err) {
    console.error('Error generating game:', err);
    res.status(500).json({ error: 'Failed to generate game board' });
  }
});

// AI Interrogation API Endpoint
app.post('/api/interrogate', async (req, res) => {
  try {
    const { suspectName, suspectRole, userQuestion, era, language, caseTitle } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      return res.json({
        answer: `[AI Offline] "${suspectName} looks nervously around the room, insisting they know nothing about the crime."`
      });
    }

    const systemInstruction = `You are playing ${suspectName}, a suspect in the murder mystery "${caseTitle}" set in era "${era}". 
Your role is ${suspectRole}. Answer the detective's question strictly in character in language "${language}". Keep responses brief (1-3 sentences), mysterious, atmospheric, and dramatic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userQuestion || 'Where were you at the time of the murder?',
      config: {
        systemInstruction,
        temperature: 0.8
      }
    });

    res.json({ answer: response.text || 'The suspect remains tight-lipped...' });
  } catch (err) {
    console.error('Interrogation error:', err);
    res.json({ answer: 'The suspect refuses to answer without an attorney.' });
  }
});

// Start Server & Vite Integration
async function main() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Murdoku AI Game Server running on http://localhost:${PORT}`);
  });
}

main();
