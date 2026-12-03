import { Bot, MessageSquare, Send, ShieldAlert, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard, Suspect } from '../types';

interface NarrativePanelProps {
  board: PuzzleBoard;
  language: Language;
}

export const NarrativePanel: React.FC<NarrativePanelProps> = ({ board, language }) => {
  const { t } = useTranslation();

  const [selectedSuspect, setSelectedSuspect] = useState<Suspect>(board.suspects[0]);
  const [question, setQuestion] = useState('');
  const [chatLog, setChatLog] = useState<Array<{ sender: 'user' | 'suspect'; text: string; name: string; avatar?: string }>>([
    {
      sender: 'suspect',
      text: board.narrative.interrogationQuotes[board.suspects[0].id] || `I have nothing to hide, Detective! Ask whatever you want.`,
      name: board.suspects[0].name,
      avatar: board.suspects[0].avatar
    }
  ]);
  const [isAsking, setIsAsking] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isAsking) return;

    const userQ = question;
    setQuestion('');
    setChatLog(prev => [...prev, { sender: 'user', text: userQ, name: 'You' }]);
    setIsAsking(true);

    try {
      const res = await fetch('/api/interrogate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          suspectName: selectedSuspect.name,
          suspectRole: selectedSuspect.role,
          userQuestion: userQ,
          era: board.era,
          language: language,
          caseTitle: board.narrative.title
        })
      });

      const data = await res.json();
      setChatLog(prev => [
        ...prev,
        {
          sender: 'suspect',
          text: data.answer || 'The suspect remains silent.',
          name: selectedSuspect.name,
          avatar: selectedSuspect.avatar
        }
      ]);
    } catch (err) {
      setChatLog(prev => [
        ...prev,
        {
          sender: 'suspect',
          text: `[Interrogation offline] "${selectedSuspect.name} insists on their innocence."`,
          name: selectedSuspect.name,
          avatar: selectedSuspect.avatar
        }
      ]);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-4 shadow-lg space-y-4">
      {/* Case Briefing */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <ShieldAlert className="w-5 h-5 text-red-600" />
          <h2 className="font-black text-base text-stone-900 dark:text-stone-100">
            {board.narrative.title}
          </h2>
        </div>
        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-medium">
          {board.narrative.synopsis}
        </p>
      </div>

      {/* AI Interrogation Terminal */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-500" />
            <span>{t('GAME.NARRATIVE.INTERROGATE')}</span>
          </h3>
          <span className="text-[10px] font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Gemini AI ({language.toUpperCase()})
          </span>
        </div>

        {/* Suspect Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {board.suspects.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setSelectedSuspect(s);
                setChatLog([
                  {
                    sender: 'suspect',
                    text: board.narrative.interrogationQuotes[s.id] || `What do you want to know, Detective?`,
                    name: s.name,
                    avatar: s.avatar
                  }
                ]);
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-xl border flex items-center gap-1.5 whitespace-nowrap transition-all ${
                selectedSuspect.id === s.id
                  ? 'bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 shadow'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
              }`}
            >
              {s.avatar && (
                <img src={s.avatar} alt={s.name} className="w-4 h-4 rounded-full border border-stone-500" />
              )}
              <span>{s.letter}:</span>
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        {/* Chat Messages Log */}
        <div className="bg-stone-200/50 dark:bg-stone-950 p-3 rounded-xl border border-stone-300/60 dark:border-stone-800 max-h-48 overflow-y-auto space-y-2">
          {chatLog.map((msg, i) => (
            <div
              key={i}
              className={`flex flex-col text-xs ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div className="flex items-center gap-1 mb-0.5">
                {msg.avatar && (
                  <img src={msg.avatar} alt={msg.name} className="w-3.5 h-3.5 rounded-full" />
                )}
                <span className="text-[9px] font-bold text-stone-400">{msg.name}</span>
              </div>
              <div
                className={`p-2.5 rounded-xl max-w-[85%] font-medium leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-red-600 text-white rounded-br-none'
                    : 'bg-stone-300 dark:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-bl-none border border-stone-400/30'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isAsking && (
            <div className="flex items-center gap-2 text-xs text-amber-500 font-medium animate-pulse">
              <Bot className="w-4 h-4" />
              <span>{selectedSuspect.name} {t('GAME.NARRATIVE.FORMULATING_ALIBI')}</span>
            </div>
          )}
        </div>

        {/* Question Form */}
        <form onSubmit={handleAsk} className="flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder={t('GAME.NARRATIVE.INTERROGATE_PLACEHOLDER')}
            className="flex-1 px-3 py-2 text-xs rounded-xl bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-red-500 outline-none"
          />
          <button
            type="submit"
            disabled={!question.trim() || isAsking}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow flex items-center gap-1 transition-all disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t('GAME.NARRATIVE.ASK_AI')}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
