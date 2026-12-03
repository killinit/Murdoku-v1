import { Medal, Trophy, User, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import { LeaderboardEntry, Language } from '../types';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      setLeaderboard(data.leaderboard || []);
    } catch (err) {
      console.error('Failed to load leaderboard', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-stone-900 dark:text-stone-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black">{t('LEADERBOARD.MODAL.TITLE')}</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">{t('LEADERBOARD.MODAL.SUBTITLE')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Table Body */}
        <div className="py-4">
          {loading ? (
            <div className="py-12 text-center text-xs text-stone-500 font-medium animate-pulse">
              {t('LEADERBOARD.MODAL.LOADING')}
            </div>
          ) : (
            <div className="overflow-x-auto border border-stone-300 dark:border-stone-800 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold border-b border-stone-300 dark:border-stone-700">
                    <th className="p-3 w-12 text-center">{t('LEADERBOARD.MODAL.RANK')}</th>
                    <th className="p-3">{t('LEADERBOARD.MODAL.DETECTIVE')}</th>
                    <th className="p-3 text-right">{t('LEADERBOARD.MODAL.SCORE')}</th>
                    <th className="p-3 text-right">{t('LEADERBOARD.MODAL.TIME')}</th>
                    <th className="p-3 text-center">{t('LEADERBOARD.MODAL.ERA')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {leaderboard.map((entry, idx) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-stone-200/50 dark:hover:bg-stone-800/50 transition-colors"
                    >
                      <td className="p-3 text-center font-bold">
                        {idx === 0 ? (
                          <span className="text-amber-500 text-base">🥇</span>
                        ) : idx === 1 ? (
                          <span className="text-stone-400 text-base">🥈</span>
                        ) : idx === 2 ? (
                          <span className="text-amber-700 text-base">🥉</span>
                        ) : (
                          `#${idx + 1}`
                        )}
                      </td>
                      <td className="p-3 font-extrabold flex items-center gap-2">
                        <span className="text-base">{entry.avatar || '🕵️'}</span>
                        <span>{entry.username}</span>
                      </td>
                      <td className="p-3 text-right font-black text-emerald-600 dark:text-emerald-400">
                        {entry.score} pts
                      </td>
                      <td className="p-3 text-right font-mono text-stone-500">
                        {entry.timeSeconds}s
                      </td>
                      <td className="p-3 text-center capitalize font-bold text-stone-400">
                        {entry.era}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 font-extrabold text-xs rounded-xl shadow transition-all"
          >
            {t('LEADERBOARD.MODAL.CLOSE')}
          </button>
        </div>
      </div>
    </div>
  );
};
