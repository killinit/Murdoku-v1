import { BookOpen, Globe, LayoutGrid, Moon, FolderKanban, PlayCircle, Printer, Share2, Sun, Trophy, Volume2, VolumeX, Wand2, FileText, User as UserIcon, LogOut, LogIn } from 'lucide-react';
import React from 'react';
import { User } from 'firebase/auth';
import { useTranslation } from '../i18n';
import { EraTheme, Language } from '../types';

export type ActivePage = 'my-games' | 'generator' | 'game' | 'summary';

interface HeaderProps {
  activePage: ActivePage;
  onPageChange: (page: ActivePage) => void;
  era: EraTheme;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isSoundOn: boolean;
  onToggleSound: () => void;
  onOpenHowToPlay: () => void;
  onOpenLeaderboard: () => void;
  onOpenPrintPdf: () => void;
  onOpenShare: () => void;
  solvedCount: number;
  streak: number;
  detectiveRank: string;
  currentUser: User | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onPageChange,
  era,
  language,
  onLanguageChange,
  isDarkMode,
  onToggleDarkMode,
  isSoundOn,
  onToggleSound,
  onOpenHowToPlay,
  onOpenLeaderboard,
  onOpenPrintPdf,
  onOpenShare,
  solvedCount,
  streak,
  detectiveRank,
  currentUser,
  onOpenLogin,
  onLogout
}) => {
  const { t } = useTranslation();

  const eraBadges: Record<EraTheme, { label: string; bg: string }> = {
    poirot: { label: 'Art Déco 1920', bg: 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30' },
    sherlock: { label: 'Victorian Noir', bg: 'bg-stone-500/20 text-stone-600 dark:text-stone-300 border-stone-500/30' },
    modern: { label: 'Cyber Tech', bg: 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/30' },
    retro90s: { label: '90s Retro', bg: 'bg-pink-500/20 text-pink-600 dark:text-pink-400 border-pink-500/30' },
    custom: { label: 'Custom AI', bg: 'bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30' }
  };

  const pages: Array<{ id: ActivePage; label: string; icon: React.ReactNode }> = [
    {
      id: 'my-games',
      label: t('COMMON.NAV.MY_GAMES'),
      icon: <FolderKanban className="w-4 h-4" />
    },
    {
      id: 'generator',
      label: t('COMMON.NAV.GENERATOR'),
      icon: <Wand2 className="w-4 h-4" />
    },
    {
      id: 'game',
      label: t('COMMON.NAV.THE_GAME'),
      icon: <PlayCircle className="w-4 h-4" />
    },
    {
      id: 'summary',
      label: t('COMMON.NAV.SUMMARY'),
      icon: <FileText className="w-4 h-4" />
    }
  ];

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-stone-100/90 dark:bg-stone-900/90 border-b border-stone-300 dark:border-stone-800 px-3 py-2.5 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-red-600 text-white font-black text-lg flex items-center justify-center shadow-md tracking-wider border border-red-500/40">
            M
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-stone-900 dark:text-stone-100 leading-none">
                {t('COMMON.HEADER.APP_TITLE')}
              </h1>
              <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${eraBadges[era].bg}`}>
                {eraBadges[era].label}
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-stone-500 dark:text-stone-400 font-medium">
              {detectiveRank} • 🔥 {streak} {t('COMMON.HEADER.STREAK')}
            </p>
          </div>
        </div>

        {/* 4-Page Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-stone-200 dark:bg-stone-800 p-1 rounded-2xl shadow-inner border border-stone-300 dark:border-stone-700">
          {pages.map(p => {
            const isActive = activePage === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onPageChange(p.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                {p.icon}
                <span className="hidden sm:inline">{p.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Utilities & Controls */}
        <div className="flex items-center gap-1 flex-wrap">
          <button
            onClick={onOpenHowToPlay}
            title={t('COMMON.HEADER.HOW_TO_PLAY')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenLeaderboard}
            title={t('COMMON.HEADER.LEADERBOARD')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
          </button>

          <button
            onClick={onOpenPrintPdf}
            title={t('COMMON.HEADER.PRINT_PDF')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenShare}
            title={t('COMMON.HEADER.SHARE')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleSound}
            title={t('COMMON.HEADER.SOUND')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            {isSoundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-stone-400" />}
          </button>

          <button
            onClick={onToggleDarkMode}
            title={isDarkMode ? t('COMMON.HEADER.LIGHT_MODE') : t('COMMON.HEADER.DARK_MODE')}
            className="p-1.5 sm:p-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-all"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switcher */}
          <div className="relative flex items-center">
            <Globe className="w-3.5 h-3.5 absolute left-2 text-stone-500 dark:text-stone-400 pointer-events-none" />
            <select
              value={language}
              onChange={e => onLanguageChange(e.target.value as Language)}
              className="pl-7 pr-2 py-1.5 text-xs font-semibold rounded-lg bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-0 focus:ring-2 focus:ring-red-500 cursor-pointer"
            >
              <option value="en">EN 🇬🇧</option>
              <option value="es">ES 🇪🇸</option>
              <option value="fr">FR 🇫🇷</option>
              <option value="de">DE 🇩🇪</option>
              <option value="pl">PL 🇵🇱</option>
              <option value="ja">JA 🇯🇵</option>
              <option value="it">IT 🇮🇹</option>
            </select>
          </div>

          {/* Firebase Auth Account Status */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 pl-2.5 pr-1.5 py-1 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <UserIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="max-w-[100px] sm:max-w-[140px] truncate" title={currentUser.email || ''}>
                {currentUser.email?.split('@')[0] || 'Detective'}
              </span>
              <button
                onClick={onLogout}
                title="Log Out"
                className="p-1 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all ml-1"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow-md transition-all active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
