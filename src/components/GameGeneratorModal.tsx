import { Bot, Sparkles, Wand2, X } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { EraTheme, Language } from '../types';

interface GameGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onGenerate: (
    era: EraTheme,
    size: number,
    language: Language,
    customPrompt: string,
    difficulty: number,
    suspectCount?: number,
    avatarStyle?: string
  ) => void;
  isLoading: boolean;
}

export const GameGeneratorModal: React.FC<GameGeneratorModalProps> = ({
  isOpen,
  onClose,
  language,
  onGenerate,
  isLoading
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();

  const [selectedEra, setSelectedEra] = useState<EraTheme>('poirot');
  const [gridSize, setGridSize] = useState<number>(4);
  const [suspectCount, setSuspectCount] = useState<number>(4);
  const [avatarStyle, setAvatarStyle] = useState<string>('preset12');
  const [difficulty, setDifficulty] = useState<number>(1);
  const [customPrompt, setCustomPrompt] = useState<string>('');

  const eras: Array<{ id: EraTheme; title: string; desc: string; icon: string; bg: string }> = [
    {
      id: 'poirot',
      title: t('GENERATOR.ERAS.POIROT_TITLE'),
      desc: t('GENERATOR.ERAS.POIROT_DESC'),
      icon: '🕵️‍♂️',
      bg: 'border-amber-500/50 hover:bg-amber-500/10'
    },
    {
      id: 'sherlock',
      title: t('GENERATOR.ERAS.SHERLOCK_TITLE'),
      desc: t('GENERATOR.ERAS.SHERLOCK_DESC'),
      icon: '🔍',
      bg: 'border-stone-500/50 hover:bg-stone-500/10'
    },
    {
      id: 'modern',
      title: t('GENERATOR.ERAS.MODERN_TITLE'),
      desc: t('GENERATOR.ERAS.MODERN_DESC'),
      icon: '💻',
      bg: 'border-cyan-500/50 hover:bg-cyan-500/10'
    },
    {
      id: 'retro90s',
      title: t('GENERATOR.ERAS.RETRO90S_TITLE'),
      desc: t('GENERATOR.ERAS.RETRO90S_DESC'),
      icon: '👾',
      bg: 'border-pink-500/50 hover:bg-pink-500/10'
    },
    {
      id: 'custom',
      title: t('GENERATOR.ERAS.CUSTOM_TITLE'),
      desc: t('GENERATOR.ERAS.CUSTOM_DESC'),
      icon: '✨',
      bg: 'border-purple-500/50 hover:bg-purple-500/10'
    }
  ];

  const handleLaunch = () => {
    onGenerate(selectedEra, gridSize, language, customPrompt, difficulty, suspectCount, avatarStyle);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-stone-900 dark:text-stone-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-600/10 text-red-600 dark:text-red-400 rounded-xl">
              <Wand2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">{t('GENERATOR.PAGE.TITLE')}</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t('GENERATOR.PAGE.ERA_THEME')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Era Selection Grid */}
        <div className="py-4 space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {t('GENERATOR.PAGE.ERA_THEME')}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {eras.map(era => {
              const isSelected = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(era.id)}
                  className={`text-left p-3 rounded-xl border-2 transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-red-600 bg-red-600/10 dark:bg-red-600/20 shadow-md scale-[1.01]'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-850 ' + era.bg
                  }`}
                >
                  <span className="text-2xl">{era.icon}</span>
                  <div>
                    <h3 className="font-bold text-sm leading-snug">{era.title}</h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 line-clamp-2">
                      {era.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Custom Prompt Input */}
          {selectedEra === 'custom' && (
            <div className="pt-2 animate-fadeIn">
              <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 mb-1">
                {t('GENERATOR.ERAS.CUSTOM_TITLE')}
              </label>
              <textarea
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                placeholder={t('GENERATOR.ERAS.CUSTOM_PLACEHOLDER')}
                className="w-full p-3 text-sm rounded-xl bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-red-500 outline-none"
                rows={2}
              />
            </div>
          )}

          {/* Suspect Count & Avatar Generation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-200 dark:border-stone-800">
            {/* Number of Suspects */}
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 dark:text-stone-400 mb-2">
                {t('GENERATOR.PAGE.SUSPECT_COUNT')} ({suspectCount})
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[3, 4, 5, 6, 7, 8, 9, 10].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setSuspectCount(cnt)}
                    className={`py-1.5 text-xs font-extrabold rounded-lg border text-center transition-all ${
                      suspectCount === cnt
                        ? 'bg-red-600 text-white border-red-600 shadow-sm'
                        : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            {/* Avatar Style */}
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 dark:text-stone-400 mb-2">
                {t('GENERATOR.PAGE.AVATAR_STYLE')}
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { id: 'preset12', label: `🎭 ${t('GENERATOR.AVATARS.PRESET12')}` },
                  { id: 'cyber', label: `🤖 ${t('GENERATOR.AVATARS.CYBER')}` },
                  { id: 'custom', label: `✨ ${t('GENERATOR.AVATARS.CUSTOM')}` }
                ].map(av => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatarStyle(av.id)}
                    className={`py-1.5 px-3 text-left text-xs font-bold rounded-xl border transition-all ${
                      avatarStyle === av.id
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/50 shadow-xs'
                        : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {av.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Controls: Grid Size & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-200 dark:border-stone-800">
            {/* Size */}
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 dark:text-stone-400 mb-2">
                {t('GENERATOR.PAGE.GRID_SIZE')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[4, 5, 6].map(sz => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setGridSize(sz)}
                    className={`py-2 text-xs font-extrabold rounded-xl border text-center transition-all ${
                      gridSize === sz
                        ? 'bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 shadow-sm'
                        : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                    }`}
                  >
                    {sz} x {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 dark:text-stone-400 mb-2">
                {t('GENERATOR.PAGE.DIFFICULTY')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { level: 1, label: t('GENERATOR.DIFFICULTIES.EASY') },
                  { level: 2, label: t('GENERATOR.DIFFICULTIES.MEDIUM') },
                  { level: 3, label: t('GENERATOR.DIFFICULTIES.HARD') }
                ].map(d => (
                  <button
                    key={d.level}
                    type="button"
                    onClick={() => setDifficulty(d.level)}
                    className={`py-2 text-xs font-extrabold rounded-xl border text-center transition-all ${
                      difficulty === d.level
                        ? 'bg-red-600 text-white border-red-600 shadow-sm'
                        : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer / Launch Button */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-xl"
          >
            {t('HOW_TO_PLAY.MODAL.CLOSE')}
          </button>
          <button
            onClick={handleLaunch}
            disabled={isLoading}
            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Bot className="w-5 h-5 animate-spin" />
                <span>{t('GENERATOR.PAGE.GENERATING')}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>{t('GENERATOR.PAGE.GENERATE_BUTTON')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
