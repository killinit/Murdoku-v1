import confetti from 'canvas-confetti';
import { Award, ArrowRight, CheckCircle2, ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard } from '../types';

interface VictoriousModalProps {
  isOpen: boolean;
  onClose: () => void;
  board: PuzzleBoard;
  timeElapsed: number;
  hintsUsed: number;
  streak: number;
  onNextCase: () => void;
  language: Language;
}

export const VictoriousModal: React.FC<VictoriousModalProps> = ({
  isOpen,
  onClose,
  board,
  timeElapsed,
  hintsUsed,
  streak,
  onNextCase,
  language
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();

  const [username, setUsername] = useState('Detective');
  const [submitted, setSubmitted] = useState(false);

  // Score calculation
  const baseScore = board.difficultyRating || 500;
  const timeBonus = Math.max(0, 300 - timeElapsed) * 2;
  const hintPenalty = hintsUsed * 50;
  const totalScore = Math.max(100, baseScore + timeBonus - hintPenalty);

  useEffect(() => {
    // Fire celebratory confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const handleSubmitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || submitted) return;

    try {
      await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.slice(0, 20),
          score: totalScore,
          timeSeconds: timeElapsed,
          era: board.era,
          difficulty: `${board.size}x${board.size}`,
          avatar: '🕵️'
        })
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit score', err);
    }
  };

  const murderer = board.suspects.find(s => s.id === board.murdererId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-stone-100 dark:bg-stone-900 border-2 border-emerald-500/50 rounded-3xl max-w-lg w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-stone-900 dark:text-stone-100 text-center space-y-5">
        {/* Celebration Header */}
        <div className="space-y-2">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-500/40 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
            {t('VICTORIOUS.MODAL.TITLE')}
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-300 font-medium">
            {t('VICTORIOUS.MODAL.DESC')}
          </p>
        </div>

        {/* Murderer Unmasked Revelation */}
        <div className="bg-stone-200/80 dark:bg-stone-800/80 p-4 rounded-2xl border border-stone-300 dark:border-stone-700 text-left space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-red-600" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300">
              {t('VICTORIOUS.MODAL.CULPRIT_UNMASKED')}
            </span>
          </div>
          <p className="font-serif text-xs text-stone-800 dark:text-stone-200 leading-relaxed pt-1">
            {board.narrative.resolution}
          </p>
          {murderer && (
            <div className="pt-2 font-black text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-red-600 text-white flex items-center justify-center font-sans text-xs">
                {murderer.letter}
              </span>
              <span>{murderer.name} {t('SUMMARY.PAGE.WAS_MURDERER')}</span>
            </div>
          )}
        </div>

        {/* Score Stats Grid */}
        <div className="grid grid-cols-3 gap-2 bg-stone-200 dark:bg-stone-950 p-3 rounded-2xl border border-stone-300 dark:border-stone-800">
          <div>
            <span className="text-[10px] font-bold text-stone-400 block uppercase">{t('LEADERBOARD.MODAL.SCORE')}</span>
            <span className="text-xl font-black text-emerald-500">{totalScore}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-stone-400 block uppercase">{t('VICTORIOUS.MODAL.TIME_TAKEN')}</span>
            <span className="text-xl font-black text-stone-700 dark:text-stone-200">{timeElapsed}s</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-stone-400 block uppercase">{t('COMMON.HEADER.STREAK')}</span>
            <span className="text-xl font-black text-amber-500">🔥 {streak}</span>
          </div>
        </div>

        {/* Leaderboard Submission */}
        {!submitted ? (
          <form onSubmit={handleSubmitScore} className="p-3 bg-stone-200/50 dark:bg-stone-800/50 rounded-2xl border border-stone-300 dark:border-stone-700 space-y-2">
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 text-left">
              {t('VICTORIOUS.MODAL.SUBMIT_LABEL')}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 font-bold outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-stone-900 font-black text-xs rounded-xl shadow flex items-center gap-1"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>{t('VICTORIOUS.MODAL.SUBMIT_BTN')}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-2.5 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold border border-emerald-500/30 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>{t('VICTORIOUS.MODAL.SUBMITTED_SUCCESS')}</span>
          </div>
        )}

        {/* Next Case Action */}
        <div className="pt-2">
          <button
            onClick={onNextCase}
            className="w-full py-3 px-6 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <span>{t('VICTORIOUS.MODAL.NEXT_CASE')}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
