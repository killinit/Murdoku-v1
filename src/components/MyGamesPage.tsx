import { Award, Calendar, ChevronRight, Play, PlusCircle, Search, ShieldAlert, Sparkles, Trophy, Zap } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard, UserStats } from '../types';

export interface SavedGameRecord {
  id: string;
  title: string;
  era: string;
  size: number;
  suspectCount: number;
  solved: boolean;
  score: number;
  timeElapsed: number;
  date: string;
  board: PuzzleBoard;
  playerState?: any;
}

interface MyGamesPageProps {
  activeBoard: PuzzleBoard;
  activeBoardSolved: boolean;
  activeBoardTimeElapsed: number;
  savedGames: SavedGameRecord[];
  stats: UserStats;
  language: Language;
  onSelectGame: (board: PuzzleBoard, pageToOpen: 'game' | 'summary', stateToRestore?: any) => void;
  onOpenGenerator: () => void;
  currentUser?: any;
  onOpenLogin?: () => void;
}

export const MyGamesPage: React.FC<MyGamesPageProps> = ({
  activeBoard,
  activeBoardSolved,
  activeBoardTimeElapsed,
  savedGames,
  stats,
  language,
  onSelectGame,
  onOpenGenerator,
  currentUser,
  onOpenLogin
}) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'all' | 'solved' | 'unsolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = savedGames.filter(g => {
    if (filter === 'solved' && !g.solved) return false;
    if (filter === 'unsolved' && g.solved) return false;
    if (searchQuery.trim()) {
      return g.title.toLowerCase().includes(searchQuery.toLowerCase()) || g.era.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-3 sm:px-4 py-4 animate-fadeIn">
      {/* Firebase Cloud Sync Status Banner */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl px-4 py-2.5 flex items-center justify-between text-xs text-stone-300 shadow-md">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${currentUser ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
          <span className="font-bold">
            {currentUser
              ? `${t('MY_GAMES.PAGE.SYNC_ACTIVE')} • ${currentUser.email}`
              : t('MY_GAMES.PAGE.LOCAL_MODE')}
          </span>
        </div>
        {!currentUser && onOpenLogin && (
          <button
            onClick={onOpenLogin}
            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow transition-all active:scale-95"
          >
            {t('MY_GAMES.PAGE.LOG_IN_NOW')}
          </button>
        )}
      </div>

      {/* Page Header & Stats Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-stone-100 border border-stone-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-[11px] font-black uppercase tracking-wider bg-red-600/20 text-red-400 border border-red-500/30 rounded-full flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {stats.rankTitle}
              </span>
              <span className="px-2.5 py-1 text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                🔥 {stats.streak} {t('COMMON.HEADER.STREAK')}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
              🗂️ {t('MY_GAMES.PAGE.TITLE')}
            </h1>
            <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-xl">
              {t('MY_GAMES.PAGE.SUBTITLE')}
            </p>
          </div>

          {/* New Case Button */}
          <button
            onClick={onOpenGenerator}
            className="w-full md:w-auto px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95 border border-red-500/50"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t('MY_GAMES.PAGE.NEW_CASE')}</span>
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-stone-800">
          <div className="bg-stone-950/60 p-3 sm:p-4 rounded-2xl border border-stone-800/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Cases Solved
            </span>
            <div className="text-xl sm:text-2xl font-black text-amber-400 flex items-center gap-1.5">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>{stats.casesSolved}</span>
            </div>
          </div>

          <div className="bg-stone-950/60 p-3 sm:p-4 rounded-2xl border border-stone-800/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Win Rate
            </span>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 flex items-center gap-1.5">
              <Zap className="w-5 h-5 text-emerald-500" />
              <span>{savedGames.length > 0 ? Math.round((stats.casesSolved / savedGames.length) * 100) : 100}%</span>
            </div>
          </div>

          <div className="bg-stone-950/60 p-3 sm:p-4 rounded-2xl border border-stone-800/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Total Score
            </span>
            <div className="text-xl sm:text-2xl font-black text-cyan-400">
              {stats.totalScore} pts
            </div>
          </div>

          <div className="bg-stone-950/60 p-3 sm:p-4 rounded-2xl border border-stone-800/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Total Saved
            </span>
            <div className="text-xl sm:text-2xl font-black text-purple-400">
              {savedGames.length} cases
            </div>
          </div>
        </div>
      </div>

      {/* Active Case Banner */}
      {activeBoard && (
        <div className="bg-stone-900 border-2 border-red-600/60 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-red-600 text-white rounded">
                  {t('MY_GAMES.PAGE.ACTIVE_CASE_IN_PROGRESS')}
                </span>
                <span className="text-xs font-mono font-bold text-amber-400">
                  {activeBoard.size}x{activeBoard.size} Grid • {activeBoard.suspectCount || activeBoard.size} Suspects
                </span>
              </div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-500" />
                <span>{activeBoard.title}</span>
              </h2>
              <p className="text-xs text-stone-400 line-clamp-1">
                {activeBoard.narrative.synopsis}
              </p>
            </div>

            <button
              onClick={() => onSelectGame(activeBoard, 'game')}
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t('MY_GAMES.PAGE.RESUME_CASE_BOARD')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Case History & Saved Games List */}
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
              {t('MY_GAMES.PAGE.CASE_FILES_HISTORY')}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t('MY_GAMES.PAGE.SELECT_PAST_CASE')}
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t('MY_GAMES.PAGE.SEARCH_CASES')}
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 focus:outline-none focus:ring-2 focus:ring-red-500 w-full sm:w-40"
              />
            </div>

            <div className="flex items-center gap-1 bg-stone-200 dark:bg-stone-800 p-1 rounded-xl">
              {(['all', 'solved', 'unsolved'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                    filter === f
                      ? 'bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 shadow'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {f === 'all'
                    ? t('MY_GAMES.PAGE.FILTER_ALL')
                    : f === 'solved'
                    ? t('MY_GAMES.PAGE.FILTER_SOLVED')
                    : t('MY_GAMES.PAGE.FILTER_UNSOLVED')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <Sparkles className="w-10 h-10 text-stone-400 mx-auto" />
            <p className="text-sm text-black dark:text-white font-extrabold">{t('MY_GAMES.PAGE.EMPTY_STATE')}</p>
            <button
              onClick={onOpenGenerator}
              className="px-4 py-2 bg-red-600 text-white font-bold text-xs rounded-xl"
            >
              {t('MY_GAMES.PAGE.GENERATE_FIRST')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredGames.map(game => (
              <div
                key={game.id}
                className="bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded ${
                        game.solved
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                      }`}>
                        {game.solved ? '✓ Solved' : '⏳ In Progress'}
                      </span>

                      <span className="px-2 py-0.5 text-[10px] font-bold bg-stone-200 dark:bg-stone-750 text-stone-700 dark:text-stone-300 rounded">
                        {game.size}x{game.size} Grid
                      </span>

                      <span className="text-[10px] text-stone-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {game.date}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-sm text-stone-900 dark:text-stone-100 line-clamp-1">
                      {game.title}
                    </h3>
                  </div>

                  {game.solved && (
                    <span className="text-xs font-black text-amber-500 bg-amber-500/10 px-2 py-1 rounded-lg shrink-0">
                      +{game.score} pts
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-2 border-t border-stone-200 dark:border-stone-800">
                  <span>⏱️ Time: {formatTime(game.timeElapsed)}</span>
                  <span>🕵️ Suspects: {game.suspectCount}</span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onSelectGame(game.board, 'game', game.playerState)}
                      className="px-2.5 py-1 bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-[11px] rounded-lg transition-all"
                    >
                      Play Board
                    </button>

                    {game.solved && (
                      <button
                        onClick={() => onSelectGame(game.board, 'summary')}
                        className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-[11px] rounded-lg transition-all flex items-center gap-0.5"
                      >
                        <span>Summary</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
