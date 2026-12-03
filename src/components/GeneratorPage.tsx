import { Bot, Grid, Info, Sparkles, User, Wand2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { EraTheme, Language } from '../types';

interface GeneratorPageProps {
  language: Language;
  onGenerateGame: (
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

export const GeneratorPage: React.FC<GeneratorPageProps> = ({
  language,
  onGenerateGame,
  isLoading
}) => {
  const { t } = useTranslation();

  const [selectedEra, setSelectedEra] = useState<EraTheme>('poirot');
  const [gridSize, setGridSize] = useState<number>(5);
  const [suspectCount, setSuspectCount] = useState<number>(5);
  const [avatarStyle, setAvatarStyle] = useState<string>('preset12');
  const [difficulty, setDifficulty] = useState<number>(1);
  const [customPrompt, setCustomPrompt] = useState<string>('');

  // Grid size options requested: 5x5 to 16x16
  const gridSizeOptions = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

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
    onGenerateGame(selectedEra, gridSize, language, customPrompt, difficulty, suspectCount, avatarStyle);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-6 space-y-6 animate-fadeIn">
      {/* Title Header */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-3xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-600 text-white rounded-2xl shadow-md">
            <Wand2 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
              {t('GENERATOR.PAGE.TITLE')}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium">
              {t('GENERATOR.PAGE.SUBTITLE')}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-block px-3 py-1 bg-red-600/10 text-red-600 dark:text-red-400 font-bold text-xs rounded-full border border-red-500/30">
          Page 2 • Generator
        </span>
      </div>

      {/* Grid Size Selection (5x5 up to 16x16) */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-extrabold uppercase tracking-wider text-stone-800 dark:text-stone-200 flex items-center gap-2">
            <Grid className="w-4 h-4 text-red-600" />
            <span>{t('GENERATOR.PAGE.GRID_SIZE')}</span>
          </label>
          <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-lg">
            {gridSize} x {gridSize}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {gridSizeOptions.map(sz => (
            <button
              key={sz}
              type="button"
              onClick={() => {
                setGridSize(sz);
                if (suspectCount > sz) setSuspectCount(sz);
              }}
              className={`py-2.5 px-2 text-xs font-black rounded-xl border text-center transition-all ${
                gridSize === sz
                  ? 'bg-red-600 text-white border-red-600 shadow-md scale-105'
                  : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              {sz} x {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Furniture Rules Info Card */}
      <div className="bg-amber-500/10 border-2 border-amber-500/30 rounded-2xl p-4 sm:p-5 text-amber-900 dark:text-amber-200 space-y-2">
        <div className="flex items-center gap-2 font-black text-sm uppercase tracking-wide text-amber-600 dark:text-amber-400">
          <Info className="w-5 h-5" />
          <span>Furniture Rules & Occupancy Classification</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium pt-1">
          <div className="bg-stone-900/60 p-3 rounded-xl border border-emerald-500/30 text-emerald-300">
            <p className="font-bold text-emerald-400 mb-1">🪑 Group 1: Occupiable Furniture (Suspect Allowed)</p>
            <p className="text-stone-300">
              Chairs, Beds, Sofas, Armchairs, Benches, and Rugs. Suspects CAN sit, lie, or stand on these cells during the crime.
            </p>
          </div>
          <div className="bg-stone-900/60 p-3 rounded-xl border border-red-500/30 text-red-300">
            <p className="font-bold text-red-400 mb-1">🚪 Group 2: Non-occupiable Furniture (Blocked)</p>
            <p className="text-stone-300">
              Wardrobes, Dining Tables, Kitchen Counters, Bookshelves, and Fireplaces. Suspects CANNOT step on these cells!
            </p>
          </div>
        </div>
      </div>

      {/* Era Selection */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-5 shadow-lg space-y-3">
        <label className="text-sm font-extrabold uppercase tracking-wider text-stone-800 dark:text-stone-200 block">
          {t('GENERATOR.PAGE.ERA_THEME')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {eras.map(era => {
            const isSelected = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEra(era.id)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-red-600 bg-red-600/10 dark:bg-red-600/20 shadow-md scale-[1.01]'
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-850 ' + era.bg
                }`}
              >
                <span className="text-3xl">{era.icon}</span>
                <div>
                  <h3 className="font-extrabold text-sm leading-snug text-black">
                    {era.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                    {era.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedEra === 'custom' && (
          <div className="pt-2">
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 mb-1">
              {t('GENERATOR.ERAS.CUSTOM_TITLE')}
            </label>
            <textarea
              value={customPrompt}
              onChange={e => setCustomPrompt(e.target.value)}
              placeholder={t('GENERATOR.ERAS.CUSTOM_PLACEHOLDER')}
              className="w-full p-3 text-xs sm:text-sm rounded-xl bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-red-500 outline-none"
              rows={3}
            />
          </div>
        )}
      </div>

      {/* Additional Settings: Suspect Count & Avatar Style */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-5 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-extrabold uppercase text-stone-700 dark:text-stone-300 mb-2 flex items-center gap-1.5">
            <User className="w-4 h-4 text-red-500" />
            <span>{t('GENERATOR.PAGE.SUSPECT_COUNT')} ({suspectCount})</span>
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: Math.min(gridSize, 14) - 2 }, (_, i) => i + 3).map(cnt => (
              <button
                key={cnt}
                type="button"
                onClick={() => setSuspectCount(cnt)}
                className={`py-2 text-xs font-black rounded-xl border text-center transition-all ${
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

        <div>
          <label className="block text-xs font-extrabold uppercase text-stone-700 dark:text-stone-300 mb-2">
            {t('GENERATOR.PAGE.AVATAR_STYLE')}
          </label>
          <div className="space-y-2">
            {[
              { id: 'preset12', label: `🎭 ${t('GENERATOR.AVATARS.PRESET12')}` },
              { id: 'cyber', label: `🤖 ${t('GENERATOR.AVATARS.CYBER')}` },
              { id: 'custom', label: `✨ ${t('GENERATOR.AVATARS.CUSTOM')}` }
            ].map(av => (
              <button
                key={av.id}
                type="button"
                onClick={() => setAvatarStyle(av.id)}
                className={`w-full py-2 px-3 text-left text-xs font-bold rounded-xl border transition-all ${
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

      {/* Generate & Launch Button */}
      <div className="pt-2 flex justify-center">
        <button
          onClick={handleLaunch}
          disabled={isLoading}
          className="w-full max-w-md py-4 bg-red-600 hover:bg-red-700 text-white font-black text-base rounded-2xl shadow-2xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 border border-red-500/40"
        >
          {isLoading ? (
            <>
              <Bot className="w-6 h-6 animate-spin" />
              <span>{t('GENERATOR.PAGE.GENERATING')}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6" />
              <span>{t('GENERATOR.PAGE.GENERATE_BUTTON')}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
