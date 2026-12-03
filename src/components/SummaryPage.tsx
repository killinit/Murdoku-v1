import { Award, CheckCircle2, ChevronRight, Clock, FileText, PlusCircle, Printer, RefreshCw, RotateCcw, Share2, ShieldCheck, Trophy, AlertTriangle, HelpCircle } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard } from '../types';

interface SummaryPageProps {
  board: PuzzleBoard;
  isSolved: boolean;
  score: number;
  timeElapsed: number;
  hintsUsed: number;
  language: Language;
  onGoToMyGames: () => void;
  onOpenGenerator: () => void;
  onReviewBoard: () => void;
  onPrintPdf: () => void;
  onShare: () => void;
}

export const SummaryPage: React.FC<SummaryPageProps> = ({
  board,
  isSolved,
  score,
  timeElapsed,
  hintsUsed,
  language,
  onGoToMyGames,
  onOpenGenerator,
  onReviewBoard,
  onPrintPdf,
  onShare
}) => {
  const { t } = useTranslation();

  const murderer = board.suspects.find(s => s.id === board.murdererId);
  const victim = board.suspects.find(s => s.id === board.victimId);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-6 space-y-6 animate-fadeIn">
      {/* Verdict Header Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl relative overflow-hidden text-white ${
        isSolved
          ? 'bg-gradient-to-r from-emerald-900 via-stone-900 to-emerald-950 border-emerald-500/60'
          : 'bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 border-amber-500/60'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                isSolved
                  ? 'bg-emerald-500 text-stone-950'
                  : 'bg-amber-500 text-stone-950'
              }`}>
                {isSolved ? '✓ Verdict Confirmed' : '⚠️ Investigation Incomplete'}
              </span>
              <span className="text-xs font-mono font-bold text-stone-300">
                {board.size}x{board.size} Grid • {board.suspectCount || board.size} Suspects
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              {isSolved ? t('SUMMARY.PAGE.TITLE_SOLVED') : t('SUMMARY.PAGE.TITLE_INSPECT')}
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              {isSolved ? t('SUMMARY.PAGE.DESC_SOLVED') : t('SUMMARY.PAGE.DESC_INSPECT')}
            </p>
          </div>

          <div className="flex flex-col items-end bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              {t('SUMMARY.PAGE.SCORE_LABEL')}
            </span>
            <span className="text-3xl font-black text-amber-400">
              {score} pts
            </span>
          </div>
        </div>
      </div>

      {/* Murderer Revelation Card */}
      {murderer && victim && (
        <div className="bg-stone-900 border-2 border-red-600/60 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 font-black text-sm uppercase text-red-500 tracking-wider">
            <ShieldCheck className="w-5 h-5" />
            <span>The Culprit Unmasked</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 bg-stone-950/80 p-5 rounded-2xl border border-stone-800">
            <div className="relative">
              <img
                src={murderer.avatar}
                alt={murderer.name}
                className="w-20 h-20 rounded-2xl border-2 border-red-600 shadow-md object-cover bg-stone-800"
              />
              <span className="absolute -top-2 -right-2 w-7 h-7 bg-red-600 text-white rounded-full font-black text-xs flex items-center justify-center border-2 border-stone-900">
                {murderer.letter}
              </span>
            </div>

            <div className="space-y-1 text-center sm:text-left flex-1">
              <h2 className="text-xl font-extrabold text-white">
                {murderer.name} ({murderer.letter}) {t('SUMMARY.PAGE.WAS_MURDERER')}
              </h2>
              <p className="text-xs text-stone-400 leading-relaxed">
                {board.narrative.resolution}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Case Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-4 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-stone-400 block mb-1">
            Solve Time
          </span>
          <div className="text-lg font-black text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-sky-500" />
            <span>{formatTime(timeElapsed)}</span>
          </div>
        </div>

        <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-4 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-stone-400 block mb-1">
            Hints Used
          </span>
          <div className="text-lg font-black text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-amber-500" />
            <span>{hintsUsed}</span>
          </div>
        </div>

        <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-4 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-stone-400 block mb-1">
            Grid Size
          </span>
          <div className="text-lg font-black text-stone-900 dark:text-stone-100">
            {board.size} x {board.size}
          </div>
        </div>

        <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-4 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-stone-400 block mb-1">
            Era Theme
          </span>
          <div className="text-lg font-black text-stone-900 dark:text-stone-100 capitalize">
            {board.era}
          </div>
        </div>
      </div>

      {/* Clues Checklist */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-5 shadow-lg space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <FileText className="w-4 h-4 text-red-500" />
          <span>Case File Clues Verification</span>
        </h3>

        <div className="space-y-2">
          {board.clues.map(c => (
            <div
              key={c.id}
              className="p-3 rounded-xl bg-white dark:bg-stone-100 border border-stone-200 dark:border-stone-300 text-xs font-semibold text-black dark:text-black flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-stone-300 dark:border-stone-800">
        <button
          onClick={onGoToMyGames}
          className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg flex items-center gap-2 transition-all"
        >
          <span>🗂️ My Games</span>
        </button>

        <button
          onClick={onOpenGenerator}
          className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg flex items-center gap-2 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Generate New Game</span>
        </button>

        <button
          onClick={onReviewBoard}
          className="px-5 py-3 bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-extrabold text-xs sm:text-sm rounded-2xl shadow-md transition-all"
        >
          <span>🔍 Review Board</span>
        </button>

        <button
          onClick={onPrintPdf}
          className="px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-md flex items-center gap-2 transition-all"
        >
          <Printer className="w-4 h-4" />
          <span>Print Case PDF</span>
        </button>

        <button
          onClick={onShare}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-md flex items-center gap-2 transition-all"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Case</span>
        </button>
      </div>
    </div>
  );
};
