import { Check, HelpCircle, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../i18n';
import { Language } from '../types';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-stone-900 dark:text-stone-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black">{t('HOW_TO_PLAY.MODAL.TITLE')}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-4 space-y-6 text-sm">
          {/* Goal Section */}
          <div>
            <h3 className="font-extrabold text-base mb-1 text-red-600 dark:text-red-400">{t('HOW_TO_PLAY.MODAL.GOAL_TITLE')}</h3>
            <p className="text-stone-700 dark:text-stone-300 bg-stone-200/60 dark:bg-stone-800/60 p-3 rounded-xl border border-stone-300/50 dark:border-stone-700/50 font-medium">
              {t('HOW_TO_PLAY.MODAL.GOAL_DESC')}
            </p>
          </div>

          {/* Rules Cards */}
          <div>
            <h3 className="font-extrabold text-base mb-3">{t('HOW_TO_PLAY.MODAL.RULES_TITLE')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card 1 */}
              <div className="bg-stone-200/50 dark:bg-stone-800/50 border border-stone-300 dark:border-stone-700 rounded-xl p-3 flex flex-col items-center text-center">
                <span className="font-bold text-xs mb-2">{t('HOW_TO_PLAY.MODAL.RULE1')}</span>
                <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded-lg border border-stone-400/50">
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-amber-500 text-stone-900 font-black flex items-center justify-center text-xs rounded-full shadow">●</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                  <span className="w-6 h-6 bg-red-500/20 text-red-600 font-bold flex items-center justify-center text-xs rounded">X</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-stone-200/50 dark:bg-stone-800/50 border border-stone-300 dark:border-stone-700 rounded-xl p-3 flex flex-col items-center text-center">
                <span className="font-bold text-xs mb-2">{t('HOW_TO_PLAY.MODAL.RULE2')}</span>
                <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded-lg border border-stone-400/50">
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-amber-500 text-stone-900 font-black flex items-center justify-center text-xs rounded-full shadow">●</span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                  <span className="w-6 h-6 bg-stone-400/40 dark:bg-stone-800 rounded"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Furniture Rules & Occupancy Classification */}
          <div>
            <h3 className="font-extrabold text-base mb-3 text-amber-600 dark:text-amber-400 flex items-center gap-2">
              <span>🪑</span>
              <span>{t('HOW_TO_PLAY.MODAL.FURNITURE_RULES_TITLE')}</span>
            </h3>
            <div className="space-y-3">
              {/* Group 1 */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-xs">
                <h4 className="font-black text-emerald-700 dark:text-emerald-400 mb-1">
                  {t('HOW_TO_PLAY.MODAL.FURNITURE_GROUP1_TITLE')}
                </h4>
                <p className="text-stone-700 dark:text-stone-300 font-medium">
                  {t('HOW_TO_PLAY.MODAL.FURNITURE_GROUP1_DESC')}
                </p>
              </div>

              {/* Group 2 */}
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-xs">
                <h4 className="font-black text-red-700 dark:text-red-400 mb-1">
                  {t('HOW_TO_PLAY.MODAL.FURNITURE_GROUP2_TITLE')}
                </h4>
                <p className="text-stone-700 dark:text-stone-300 font-medium">
                  {t('HOW_TO_PLAY.MODAL.FURNITURE_GROUP2_DESC')}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div>
            <h3 className="font-extrabold text-base mb-2">{t('HOW_TO_PLAY.MODAL.CONTROLS_TITLE')}</h3>
            <ul className="space-y-1.5 list-disc list-inside text-xs text-stone-700 dark:text-stone-300 bg-stone-200/40 dark:bg-stone-800/40 p-3 rounded-xl">
              <li><strong className="text-stone-900 dark:text-stone-100">{t('GAME.SUSPECTS.CLICK_SUSPECT')}:</strong> Activates placement for that suspect.</li>
              <li><strong className="text-stone-900 dark:text-stone-100">{t('HOW_TO_PLAY.MODAL.CLICK_CELL')}:</strong> Toggles a small candidate note letter.</li>
              <li><strong className="text-stone-900 dark:text-stone-100">{t('HOW_TO_PLAY.MODAL.HOLD_CELL')}:</strong> Places the big suspect token permanently.</li>
            </ul>
          </div>

          {/* Keywords Diagram Grid */}
          <div>
            <h3 className="font-extrabold text-base mb-3">{t('HOW_TO_PLAY.MODAL.KEYWORDS_TITLE')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* beside */}
              <div className="border border-stone-300 dark:border-stone-700 rounded-xl p-3 bg-stone-100 dark:bg-stone-850">
                <span className="font-black text-xs text-amber-600 dark:text-amber-400 block mb-1 uppercase tracking-wider">{t('HOW_TO_PLAY.MODAL.BESIDE')}</span>
                <p className="text-xs text-stone-600 dark:text-stone-400 mb-2">{t('HOW_TO_PLAY.MODAL.BESIDE_DESC')}</p>
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded border border-stone-400">
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/20 text-emerald-600 font-extrabold flex items-center justify-center text-xs rounded">✓</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/20 text-emerald-600 font-extrabold flex items-center justify-center text-xs rounded">✓</span>
                    <span className="w-6 h-6 bg-amber-500 text-stone-900 font-bold flex items-center justify-center text-xs rounded-full">a</span>
                    <span className="w-6 h-6 bg-emerald-500/20 text-emerald-600 font-extrabold flex items-center justify-center text-xs rounded">✓</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/20 text-emerald-600 font-extrabold flex items-center justify-center text-xs rounded">✓</span>
                    <span className="w-6 h-6"></span>
                  </div>
                </div>
              </div>

              {/* alone with */}
              <div className="border border-stone-300 dark:border-stone-700 rounded-xl p-3 bg-stone-100 dark:bg-stone-850">
                <span className="font-black text-xs text-amber-600 dark:text-amber-400 block mb-1 uppercase tracking-wider">{t('HOW_TO_PLAY.MODAL.ALONE_WITH')}</span>
                <p className="text-xs text-stone-600 dark:text-stone-400 mb-2">{t('HOW_TO_PLAY.MODAL.ALONE_WITH_DESC')}</p>
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded border border-stone-400">
                    <span className="w-6 h-6 text-red-500 font-bold flex items-center justify-center text-xs">X</span>
                    <span className="w-6 h-6 text-red-500 font-bold flex items-center justify-center text-xs">X</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 text-red-500 font-bold flex items-center justify-center text-xs">X</span>
                    <span className="w-6 h-6 bg-blue-500 text-white font-bold flex items-center justify-center text-xs rounded">a</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-red-600 text-white font-bold flex items-center justify-center text-xs rounded">b</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6"></span>
                  </div>
                </div>
              </div>

              {/* corner */}
              <div className="border border-stone-300 dark:border-stone-700 rounded-xl p-3 bg-stone-100 dark:bg-stone-850">
                <span className="font-black text-xs text-amber-600 dark:text-amber-400 block mb-1 uppercase tracking-wider">{t('HOW_TO_PLAY.MODAL.CORNER')}</span>
                <p className="text-xs text-stone-600 dark:text-stone-400 mb-2">{t('HOW_TO_PLAY.MODAL.CORNER_DESC')}</p>
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded border border-stone-400">
                    <span className="w-6 h-6 bg-emerald-500 text-white font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500 text-white font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500 text-white font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500 text-white font-bold flex items-center justify-center text-xs rounded">🟢</span>
                  </div>
                </div>
              </div>

              {/* diagonal */}
              <div className="border border-stone-300 dark:border-stone-700 rounded-xl p-3 bg-stone-100 dark:bg-stone-850">
                <span className="font-black text-xs text-amber-600 dark:text-amber-400 block mb-1 uppercase tracking-wider">{t('HOW_TO_PLAY.MODAL.DIAGONAL')}</span>
                <p className="text-xs text-stone-600 dark:text-stone-400 mb-2">{t('HOW_TO_PLAY.MODAL.DIAGONAL_DESC')}</p>
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-1 bg-stone-300 dark:bg-stone-900 p-2 rounded border border-stone-400">
                    <span className="w-6 h-6 bg-emerald-500/30 text-emerald-600 font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/30 text-emerald-600 font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-blue-500 text-white font-bold flex items-center justify-center text-xs rounded">a</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/30 text-emerald-600 font-bold flex items-center justify-center text-xs rounded">🟢</span>
                    <span className="w-6 h-6"></span>
                    <span className="w-6 h-6 bg-emerald-500/30 text-emerald-600 font-bold flex items-center justify-center text-xs rounded">🟢</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 font-extrabold text-xs rounded-xl shadow transition-all hover:opacity-90"
          >
            {t('HOW_TO_PLAY.MODAL.CLOSE')}
          </button>
        </div>
      </div>
    </div>
  );
};
