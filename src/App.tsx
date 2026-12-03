import React, { useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, doc, getDoc, onSnapshot, query, setDoc, where } from 'firebase/firestore';
import { ActivePage, Header } from './components/Header';
import { HowToPlayModal } from './components/HowToPlayModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { LoginModal } from './components/LoginModal';
import { MurdokuBoard } from './components/MurdokuBoard';
import { MyGamesPage, SavedGameRecord } from './components/MyGamesPage';
import { GeneratorPage } from './components/GeneratorPage';
import { SummaryPage } from './components/SummaryPage';
import { NarrativePanel } from './components/NarrativePanel';
import { PrintPdfModal } from './components/PrintPdfModal';
import { SocialShareModal } from './components/SocialShareModal';
import { SuspectPalette } from './components/SuspectPalette';
import { Toolbar } from './components/Toolbar';
import { VictoriousModal } from './components/VictoriousModal';
import { generateProceduralPuzzle } from './data/puzzleGenerator';
import { TRANSLATIONS } from './data/translations';
import { auth, db } from './lib/firebase';
import { I18nProvider } from './i18n';
import { EraTheme, Language, PlayerState, PuzzleBoard, UserStats } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('my-games');
  const [language, setLanguage] = useState<Language>('pl');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isSoundOn, setIsSoundOn] = useState<boolean>(true);

  // Firebase Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Modals state
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isPrintPdfOpen, setIsPrintPdfOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isVictoriousOpen, setIsVictoriousOpen] = useState(false);

  // Stats state
  const [stats, setStats] = useState<UserStats>({
    casesSolved: 0,
    totalScore: 0,
    streak: 0,
    rankTitle: 'Junior Detective'
  });

  // Saved games list
  const [savedGames, setSavedGames] = useState<SavedGameRecord[]>(() => {
    try {
      const stored = localStorage.getItem('murdoku_saved_games');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Firebase Auth Listener & Firestore Sync
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async user => {
      setCurrentUser(user);
      setAuthLoading(false);
      if (!user) {
        setIsLoginOpen(true);
      }
      if (user) {
        setIsLoginOpen(false);
        // Fetch or create user document in Firestore
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userDocRef);

          if (userSnap.exists()) {
            const data = userSnap.data();
            setStats({
              casesSolved: data.casesSolved || 0,
              totalScore: data.totalScore || 0,
              streak: data.streak || 0,
              rankTitle: data.rankTitle || 'Junior Detective'
            });
          } else {
            await setDoc(userDocRef, {
              email: user.email,
              casesSolved: stats.casesSolved,
              totalScore: stats.totalScore,
              streak: stats.streak,
              rankTitle: stats.rankTitle,
              updatedAt: new Date().toISOString()
            });
          }

          // Listen to savedGames from Firestore
          const gamesQuery = query(collection(db, 'savedGames'), where('userId', '==', user.uid));
          const unsubscribeGames = onSnapshot(gamesQuery, snapshot => {
            const loadedGames: SavedGameRecord[] = [];
            snapshot.forEach(docSnap => {
              const data = docSnap.data();
              loadedGames.push({
                id: docSnap.id,
                title: data.title,
                era: data.era,
                size: data.size,
                suspectCount: data.suspectCount,
                solved: data.solved,
                score: data.score,
                timeElapsed: data.timeElapsed,
                date: data.date,
                board: data.board,
                playerState: data.playerState
              });
            });
            setSavedGames(loadedGames);
          });

          return () => unsubscribeGames();
        } catch (err) {
          console.error('Error syncing with Firebase Firestore:', err);
        }
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Save to localStorage as backup
  useEffect(() => {
    try {
      localStorage.setItem('murdoku_saved_games', JSON.stringify(savedGames));
    } catch (e) {
      console.warn('Failed to persist saved games locally', e);
    }
  }, [savedGames]);

  // Loading state
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Active Board State
  const [board, setBoard] = useState<PuzzleBoard>(() =>
    generateProceduralPuzzle('poirot', 5, 'pl', '', 1, 5, 'preset12')
  );

  // Player Grid State
  const [playerState, setPlayerState] = useState<PlayerState>({
    notes: {},
    placed: {},
    impossible: {},
    history: [],
    timeElapsed: 0,
    hintsUsed: 0,
    mistakes: 0,
    isSolved: false,
    selectedSuspectId: board.suspects[0]?.id || '',
    activeTool: 'select'
  });

  // Sync dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Timer for active game
  useEffect(() => {
    if (activePage !== 'game' || playerState.isSolved) return;
    const timer = setInterval(() => {
      setPlayerState(prev => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, [activePage, playerState.isSolved]);

  // Auto-save player progress locally and debounced to Firestore
  useEffect(() => {
    if (activePage !== 'game' || playerState.isSolved) return;
    
    setSavedGames(prev => {
      const idx = prev.findIndex(g => g.id === board.id);
      if (idx === -1) return prev;
      
      const currentGame = prev[idx];
      if (currentGame.playerState === playerState) return prev;

      const newGames = [...prev];
      newGames[idx] = {
        ...currentGame,
        playerState: playerState,
        timeElapsed: playerState.timeElapsed
      };
      return newGames;
    });

    // Debounced Firestore sync
    const timeout = setTimeout(() => {
      if (currentUser && board.id) {
        setDoc(
          doc(db, 'savedGames', board.id),
          { playerState, timeElapsed: playerState.timeElapsed, updatedAt: new Date().toISOString() },
          { merge: true }
        ).catch(err => console.error('Error syncing game state to Firestore:', err));
      }
    }, 3000); // Save to Firestore every 3 seconds of inactivity

    return () => clearTimeout(timeout);
  }, [playerState, activePage, board.id, currentUser]);

  // Push history before edits
  const pushHistory = (current: PlayerState) => {
    return [
      ...current.history,
      {
        notes: JSON.parse(JSON.stringify(current.notes)),
        placed: JSON.parse(JSON.stringify(current.placed)),
        impossible: JSON.parse(JSON.stringify(current.impossible))
      }
    ];
  };

  // Generate Game Handler
  const handleGenerateGame = async (
    era: EraTheme,
    size: number,
    lang: Language,
    customPrompt: string,
    difficulty: number,
    suspectCount?: number,
    avatarStyle?: string
  ) => {
    setIsLoadingAI(true);
    let finalBoard = null;
    try {
      const res = await fetch('/api/generate-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ era, size, language: lang, customPrompt, difficulty, suspectCount, avatarStyle })
      });
      const data = await res.json();
      if (data.board) {
        finalBoard = data.board;
      }
    } catch {
      finalBoard = generateProceduralPuzzle(era, size, lang, customPrompt, difficulty, suspectCount, avatarStyle);
    } finally {
      if (finalBoard) {
        setBoard(finalBoard);
        const initialPlayerState = {
          notes: {},
          placed: {},
          impossible: {},
          history: [],
          timeElapsed: 0,
          hintsUsed: 0,
          mistakes: 0,
          isSolved: false,
          selectedSuspectId: finalBoard.suspects[0].id,
          activeTool: 'select' as const
        };
        
        setPlayerState(initialPlayerState);

        const newRecord: SavedGameRecord = {
          id: finalBoard.id,
          title: finalBoard.title,
          era: finalBoard.era,
          size: finalBoard.size,
          suspectCount: finalBoard.suspectCount || finalBoard.size,
          solved: false,
          score: 0,
          timeElapsed: 0,
          date: new Date().toLocaleDateString(),
          board: finalBoard,
          playerState: initialPlayerState
        };

        setSavedGames(prev => [newRecord, ...prev.filter(g => g.id !== finalBoard.id)]);

        if (currentUser) {
          try {
            await setDoc(doc(db, 'savedGames', newRecord.id), {
              ...newRecord,
              userId: currentUser.uid,
              createdAt: new Date().toISOString()
            });
          } catch (err) {
            console.error('Error saving generated game record to Firestore:', err);
          }
        }
      }
      
      setIsLoadingAI(false);
      setActivePage('game'); // Navigate to Page 3: The Game!
    }
  };

  // Cell Interactions
  const handleCellClick = (r: number, c: number) => {
    if (playerState.isSolved) return;
    const key = `${r},${c}`;
    const targetCell = board.grid[r]?.[c];

    setPlayerState(prev => {
      const selectedSuspect = board.suspects.find(s => s.id === prev.selectedSuspectId);
      const letter = selectedSuspect ? selectedSuspect.letter : 'A';

      if (prev.activeTool === 'impossible') {
        const newHistory = pushHistory(prev);
        const newPlaced = { ...prev.placed };
        const newImpossible = { ...prev.impossible };
        if (newImpossible[key]) {
          delete newImpossible[key];
        } else {
          newImpossible[key] = true;
          delete newPlaced[key];
        }
        return { ...prev, history: newHistory, placed: newPlaced, impossible: newImpossible };
      } else if (prev.activeTool === 'eraser') {
        const newHistory = pushHistory(prev);
        const newPlaced = { ...prev.placed };
        const newImpossible = { ...prev.impossible };
        const newNotes = { ...prev.notes };
        delete newPlaced[key];
        delete newImpossible[key];
        delete newNotes[key];
        return { ...prev, history: newHistory, placed: newPlaced, impossible: newImpossible, notes: newNotes };
      } else if (prev.activeTool === 'note') {
        const newHistory = pushHistory(prev);
        const newImpossible = { ...prev.impossible };
        const newNotes = { ...prev.notes };
        delete newImpossible[key];
        const cellNoteList = newNotes[key] || [];
        if (cellNoteList.includes(letter)) {
          newNotes[key] = cellNoteList.filter(l => l !== letter);
        } else {
          newNotes[key] = [...cellNoteList, letter];
        }
        return { ...prev, history: newHistory, impossible: newImpossible, notes: newNotes };
      } else {
        // Default 'select' tool -> Place Suspect on Occupiable Cell!
        if (targetCell && targetCell.occupiable === false) {
          // Non-occupiable furniture blocks suspect placement!
          return prev;
        }

        const newHistory = pushHistory(prev);
        const newPlaced = { ...prev.placed };
        const newImpossible = { ...prev.impossible };
        delete newImpossible[key];

        if (newPlaced[key] === letter) {
          // If clicking cell where suspect is already placed, toggle off
          delete newPlaced[key];
        } else {
          // If suspect was previously placed in another cell, clear old position
          Object.keys(newPlaced).forEach(k => {
            if (newPlaced[k] === letter) {
              delete newPlaced[k];
            }
          });
          newPlaced[key] = letter;
        }

        return {
          ...prev,
          history: newHistory,
          placed: newPlaced,
          impossible: newImpossible
        };
      }
    });
  };

  // Long press places suspect
  const handleCellLongPress = (r: number, c: number) => {
    if (playerState.isSolved) return;
    const key = `${r},${c}`;
    const targetCell = board.grid[r]?.[c];
    if (targetCell && targetCell.occupiable === false) return;

    setPlayerState(prev => {
      const selectedSuspect = board.suspects.find(s => s.id === prev.selectedSuspectId);
      if (!selectedSuspect) return prev;

      const newHistory = pushHistory(prev);
      const newPlaced = { ...prev.placed };
      const newImpossible = { ...prev.impossible };

      delete newImpossible[key];

      if (newPlaced[key] === selectedSuspect.letter) {
        delete newPlaced[key];
      } else {
        newPlaced[key] = selectedSuspect.letter;
      }

      return {
        ...prev,
        history: newHistory,
        placed: newPlaced,
        impossible: newImpossible
      };
    });
  };

  // Drag and drop suspect onto cell
  const handleDropSuspect = (r: number, c: number, letter: string) => {
    if (playerState.isSolved) return;
    const key = `${r},${c}`;
    const targetCell = board.grid[r]?.[c];
    if (targetCell && targetCell.occupiable === false) return;

    const suspect = board.suspects.find(s => s.letter === letter);

    setPlayerState(prev => {
      const newHistory = pushHistory(prev);
      const newPlaced = { ...prev.placed };
      const newImpossible = { ...prev.impossible };

      delete newImpossible[key];
      Object.keys(newPlaced).forEach(k => {
        if (newPlaced[k] === letter) {
          delete newPlaced[k];
        }
      });
      newPlaced[key] = letter;

      return {
        ...prev,
        history: newHistory,
        placed: newPlaced,
        impossible: newImpossible,
        selectedSuspectId: suspect ? suspect.id : prev.selectedSuspectId
      };
    });
  };

  const handlePaintCell = (r: number, c: number) => {
    handleCellClick(r, c);
  };

  const handleUndo = () => {
    if (playerState.history.length === 0) return;
    setPlayerState(prev => {
      const lastState = prev.history[prev.history.length - 1];
      return {
        ...prev,
        history: prev.history.slice(0, -1),
        notes: lastState.notes,
        placed: lastState.placed,
        impossible: lastState.impossible
      };
    });
  };

  const handleHint = () => {
    if (playerState.isSolved) return;

    for (const [suspectId, coord] of Object.entries(board.solution) as [string, { row: number; col: number }][]) {
      const key = `${coord.row},${coord.col}`;
      const suspect = board.suspects.find(s => s.id === suspectId);
      if (!suspect) continue;

      // Skip if suspect is ALREADY correctly placed on their solution coordinate
      if (playerState.placed[key] === suspect.letter) {
        continue;
      }

      // Found suspect that needs hint placement!
      setPlayerState(prev => {
        const newHistory = pushHistory(prev);
        const newPlaced = { ...prev.placed };
        const newImpossible = { ...prev.impossible };
        const newNotes = { ...prev.notes };

        // 1. Remove suspect's letter from anywhere else it was placed on the board
        Object.keys(newPlaced).forEach(k => {
          if (newPlaced[k] === suspect.letter) {
            delete newPlaced[k];
          }
        });

        // 2. Remove any other suspect letter currently occupying the target key
        delete newPlaced[key];

        // 3. Clear impossible marks and notes on the target key
        delete newImpossible[key];
        delete newNotes[key];

        // 4. Place suspect's letter at the exact correct solution coordinate
        newPlaced[key] = suspect.letter;

        return {
          ...prev,
          history: newHistory,
          placed: newPlaced,
          impossible: newImpossible,
          notes: newNotes,
          hintsUsed: prev.hintsUsed + 1
        };
      });

      break; // Apply 1 hint per click
    }
  };

  const handleClearAll = () => {
    setPlayerState(prev => ({
      ...prev,
      history: pushHistory(prev),
      notes: {},
      placed: {},
      impossible: {}
    }));
  };

  // Submit Case -> Solves and opens Page 4 Summary!
  const handleSubmit = async () => {
    let isCorrect = true;

    for (const [suspectId, coord] of Object.entries(board.solution) as [string, { row: number; col: number }][]) {
      const key = `${coord.row},${coord.col}`;
      const suspect = board.suspects.find(s => s.id === suspectId);
      if (!suspect || playerState.placed[key] !== suspect.letter) {
        isCorrect = false;
        break;
      }
    }

    const earnedScore = isCorrect
      ? Math.max(100, 1000 - playerState.timeElapsed * 2 - playerState.hintsUsed * 100)
      : 0;

    // Record into savedGames
    const newRecord: SavedGameRecord = {
      id: board.id,
      title: board.title,
      era: board.era,
      size: board.size,
      suspectCount: board.suspectCount || board.size,
      solved: isCorrect,
      score: earnedScore,
      timeElapsed: playerState.timeElapsed,
      date: new Date().toLocaleDateString(),
      board,
      playerState
    };

    setSavedGames(prev => [newRecord, ...prev.filter(g => g.id !== board.id)]);

    // Save to Firestore if user logged in
    if (currentUser) {
      try {
        await setDoc(doc(db, 'savedGames', newRecord.id), {
          ...newRecord,
          userId: currentUser.uid,
          createdAt: new Date().toISOString()
        });
      } catch (err) {
        console.error('Error saving game record to Firestore:', err);
      }
    }

    if (isCorrect) {
      setPlayerState(prev => ({ ...prev, isSolved: true }));

      const newSolved = stats.casesSolved + 1;
      const newStreak = stats.streak + 1;
      let newRank = 'Junior Detective';
      if (newStreak >= 3) newRank = 'Senior Investigator';
      if (newStreak >= 7) newRank = 'Detective Grandmaster';

      const newStats = {
        casesSolved: newSolved,
        totalScore: stats.totalScore + earnedScore,
        streak: newStreak,
        rankTitle: newRank
      };

      setStats(newStats);

      if (currentUser) {
        try {
          await setDoc(
            doc(db, 'users', currentUser.uid),
            {
              email: currentUser.email,
              ...newStats,
              updatedAt: new Date().toISOString()
            },
            { merge: true }
          );
        } catch (err) {
          console.error('Error updating user stats in Firestore:', err);
        }
      }

      setIsVictoriousOpen(true);
    } else {
      setPlayerState(prev => ({ ...prev, mistakes: prev.mistakes + 1 }));
    }

    // Always navigate to Page 4: Summary after pressing submit!
    setActivePage('summary');
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <I18nProvider initialLanguage={language} onLanguageChange={setLanguage}>
      <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors pb-12">
      {/* Navigation Header */}
      <Header
        activePage={activePage}
        onPageChange={setActivePage}
        era={board.era}
        language={language}
        onLanguageChange={setLanguage}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        isSoundOn={isSoundOn}
        onToggleSound={() => setIsSoundOn(!isSoundOn)}
        onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        onOpenPrintPdf={() => setIsPrintPdfOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        solvedCount={stats.casesSolved}
        streak={stats.streak}
        detectiveRank={stats.rankTitle}
        currentUser={currentUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />

      {/* 4-Page Content Switcher */}
      {activePage === 'my-games' && (
        <MyGamesPage
          activeBoard={board}
          activeBoardSolved={playerState.isSolved}
          activeBoardTimeElapsed={playerState.timeElapsed}
          savedGames={savedGames}
          stats={stats}
          language={language}
          currentUser={currentUser}
          onOpenLogin={() => setIsLoginOpen(true)}
          onSelectGame={(b, p, stateToRestore) => {
            setBoard(b);
            if (stateToRestore) {
              setPlayerState(stateToRestore);
            } else {
              setPlayerState({
                notes: {},
                placed: {},
                impossible: {},
                history: [],
                timeElapsed: 0,
                hintsUsed: 0,
                mistakes: 0,
                isSolved: false,
                selectedSuspectId: b.suspects[0]?.id || '',
                activeTool: 'select'
              });
            }
            setActivePage(p);
          }}
          onOpenGenerator={() => setActivePage('generator')}
        />
      )}

      {activePage === 'generator' && (
        <GeneratorPage
          language={language}
          onGenerateGame={handleGenerateGame}
          isLoading={isLoadingAI}
        />
      )}

      {activePage === 'game' && (
        <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fadeIn">
          {/* Board & Toolbar */}
          <div className="lg:col-span-7 flex flex-col items-center space-y-4">
            <MurdokuBoard
              board={board}
              playerState={playerState}
              onCellClick={handleCellClick}
              onCellLongPress={handleCellLongPress}
              onPaintCell={handlePaintCell}
              onDropSuspect={handleDropSuspect}
              hapticEnabled={true}
              language={language}
            />

            <Toolbar
              playerState={playerState}
              onSetTool={tool => setPlayerState(prev => ({ ...prev, activeTool: tool }))}
              onUndo={handleUndo}
              onHint={handleHint}
              onSubmit={handleSubmit}
              onClearAll={handleClearAll}
              language={language}
            />
          </div>

          {/* Suspect Palette & AI Interrogation */}
          <div className="lg:col-span-5 space-y-4">
            <SuspectPalette
              suspects={board.suspects}
              clues={board.clues}
              selectedSuspectId={playerState.selectedSuspectId}
              onSelectSuspect={id => setPlayerState(prev => ({ ...prev, selectedSuspectId: id }))}
              language={language}
            />

            <NarrativePanel board={board} language={language} />
          </div>
        </main>
      )}

      {activePage === 'summary' && (
        <SummaryPage
          board={board}
          isSolved={playerState.isSolved}
          score={Math.max(100, 1000 - playerState.timeElapsed * 2 - playerState.hintsUsed * 100)}
          timeElapsed={playerState.timeElapsed}
          hintsUsed={playerState.hintsUsed}
          language={language}
          onGoToMyGames={() => setActivePage('my-games')}
          onOpenGenerator={() => setActivePage('generator')}
          onReviewBoard={() => setActivePage('game')}
          onPrintPdf={() => setIsPrintPdfOpen(true)}
          onShare={() => setIsShareOpen(true)}
        />
      )}

      {/* Shared Modals */}
      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
        language={language}
      />

      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        language={language}
      />

      <PrintPdfModal
        isOpen={isPrintPdfOpen}
        onClose={() => setIsPrintPdfOpen(false)}
        board={board}
        language={language}
      />

      <SocialShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        board={board}
        language={language}
      />

      <VictoriousModal
        isOpen={isVictoriousOpen}
        onClose={() => setIsVictoriousOpen(false)}
        board={board}
        timeElapsed={playerState.timeElapsed}
        hintsUsed={playerState.hintsUsed}
        streak={stats.streak}
        onNextCase={() => {
          setIsVictoriousOpen(false);
          handleGenerateGame(board.era, board.size, language, '', 1, board.suspectCount, board.avatarStyle);
        }}
        language={language}
      />

      <LoginModal
        isOpen={isLoginOpen || (!currentUser && !authLoading)}
        isMandatory={!currentUser}
        language={language}
        onClose={() => {
          if (currentUser) setIsLoginOpen(false);
        }}
      />
    </div>
  </I18nProvider>
  );
}
