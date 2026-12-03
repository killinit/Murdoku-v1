import { CheckCircle2, Eraser, Lightbulb, Pencil, RotateCcw, UserCheck, XCircle } from 'lucide-react';
import React, { useRef } from 'react';
import { useTranslation } from '../i18n';
import { Language, PlayerState } from '../types';

interface ToolbarProps {
  playerState: PlayerState;
  onSetTool: (tool: PlayerState['activeTool']) => void;
  onUndo: () => void;
  onHint: () => void;
  onSubmit: () => void;
  onClearAll: () => void;
  language: Language;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  playerState,
  onSetTool,
  onUndo,
  onHint,
  onSubmit,
  onClearAll,
  language
}) => {
  const { t } = useTranslation();
  const longPressEraserTimer = useRef<NodeJS.Timeout | null>(null);

  const handleEraserPointerDown = () => {
    longPressEraserTimer.current = setTimeout(() => {
      if (confirm(t('GAME.TOOLBAR.CONFIRM_CLEAR'))) {
        onClearAll();
      }
    }, 600);
  };

  const handleEraserPointerUp = () => {
    if (longPressEraserTimer.current) {
      clearTimeout(longPressEraserTimer.current);
      longPressEraserTimer.current = null;
    }
  };

  // Helper text describing what active tool does
  const getToolDescription = () => {
    switch (playerState.activeTool) {
      case 'select':
        return language === 'pl'
          ? '👤 Tryb Stawiania: Kliknij wolne pole lub przeciągnij podejrzanego, aby go postawić.'
          : '👤 Place Mode: Click an occupiable cell or drag a suspect to place them.';
      case 'note':
        return language === 'pl'
          ? '✏️ Tryb Notatek: Kliknij pole, aby przełączać literę kandydata (np. A, B, C).'
          : '✏️ Note Mode: Click a cell to toggle candidate letter notes (e.g. A, B, C).';
      case 'impossible':
        return language === 'pl'
          ? '✕ Tryb X: Kliknij pole, aby oznaczyć je jako niemożliwe (wykluczone).'
          : '✕ X Tool Mode: Click a cell to mark it impossible (ruled out).';
      case 'eraser':
        return language === 'pl'
          ? '🧹 Gumka: Kliknij pole, aby wyczyścić token lub notatkę. Przytrzymaj, aby wyczyścić całą planszę.'
          : '🧹 Eraser Mode: Click any cell to clear its token or notes. Press & hold to clear all.';
      default:
        return '';
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-1.5">
      {/* Main Controls Row */}
      <div className="w-full bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-2.5 shadow-xl flex items-center justify-between gap-1.5 flex-wrap">
        {/* Tool Toggles */}
        <div className="flex items-center gap-1 flex-wrap">
          {/* Place Suspect Tool (Default) */}
          <button
            type="button"
            onClick={() => onSetTool('select')}
            className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              playerState.activeTool === 'select'
                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
            }`}
            title={t('GAME.TOOLBAR.PLACE_MODE')}
          >
            <UserCheck className="w-4 h-4 text-amber-300" />
            <span className="inline">{t('GAME.TOOLBAR.PLACE_MODE')}</span>
          </button>

          {/* Note Tool (Pencil) */}
          <button
            type="button"
            onClick={() => onSetTool('note')}
            className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              playerState.activeTool === 'note'
                ? 'bg-amber-600 text-white shadow-md ring-2 ring-amber-400'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
            }`}
            title={t('GAME.TOOLBAR.NOTE_MODE')}
          >
            <Pencil className="w-4 h-4 text-amber-300" />
            <span className="inline">{t('GAME.TOOLBAR.NOTE_MODE')}</span>
          </button>

          {/* X Tool */}
          <button
            type="button"
            onClick={() => onSetTool('impossible')}
            className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              playerState.activeTool === 'impossible'
                ? 'bg-red-600 text-white shadow-md ring-2 ring-red-400'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
            }`}
            title={t('GAME.TOOLBAR.IMPOSSIBLE_X')}
          >
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="inline">{t('GAME.TOOLBAR.IMPOSSIBLE_X')}</span>
          </button>

          {/* Eraser Tool */}
          <button
            type="button"
            onPointerDown={handleEraserPointerDown}
            onPointerUp={handleEraserPointerUp}
            onClick={() => onSetTool('eraser')}
            className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              playerState.activeTool === 'eraser'
                ? 'bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 shadow-md ring-2 ring-stone-400'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
            }`}
            title={t('GAME.TOOLBAR.ERASER')}
          >
            <Eraser className="w-4 h-4" />
            <span className="inline">{t('GAME.TOOLBAR.ERASER')}</span>
          </button>

          {/* Undo */}
          <button
            type="button"
            onClick={onUndo}
            disabled={playerState.history.length === 0}
            className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700 disabled:opacity-40 transition-all"
            title={t('GAME.TOOLBAR.UNDO')}
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">{t('GAME.TOOLBAR.UNDO')}</span>
          </button>

          {/* Hint */}
          <button
            type="button"
            onClick={onHint}
            className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-black flex items-center gap-1.5 bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all"
            title={t('GAME.TOOLBAR.HINT')}
          >
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">{t('GAME.TOOLBAR.HINT')}</span>
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={onSubmit}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md flex items-center gap-2 transition-all active:scale-95 ml-auto"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{t('GAME.TOOLBAR.SUBMIT')}</span>
        </button>
      </div>

      {/* Active Tool Guidance Banner */}
      <div className="w-full px-3 py-1.5 bg-stone-900/90 border border-stone-800 text-amber-300 text-[11px] sm:text-xs font-medium rounded-xl shadow-inner flex items-center justify-between">
        <span>{getToolDescription()}</span>
      </div>
    </div>
  );
};
