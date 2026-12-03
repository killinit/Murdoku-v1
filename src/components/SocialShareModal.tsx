import { Check, Copy, Share2, X } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard } from '../types';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  board: PuzzleBoard;
  language: Language;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  isOpen,
  onClose,
  board,
  language
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const shareText = `🕵️ Murdoku AI Case Solved!\n📜 Case: "${board.narrative.title}" (${board.era.toUpperCase()})\n🔪 Can you unmask the murderer?\nTry Murdoku AI now!`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: board.narrative.title,
          text: shareText,
          url: window.location.href
        });
      } catch (e) {
        console.warn('Share cancelled', e);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl max-w-md w-full p-5 shadow-2xl text-stone-900 dark:text-stone-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-black">{t('SOCIAL.SHARE.TITLE')}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Share Card Preview */}
        <div className="py-4 space-y-4">
          <div className="bg-stone-900 text-stone-100 p-4 rounded-xl border border-stone-800 space-y-2 font-mono text-xs shadow-inner">
            <div className="text-amber-400 font-bold">🔍 {t('SOCIAL.SHARE.CARD_TITLE')}</div>
            <p className="font-extrabold text-sm">{board.narrative.title}</p>
            <p className="text-stone-400 text-[10px]">{t('LEADERBOARD.MODAL.ERA')}: {board.era.toUpperCase()} • {t('GENERATOR.PAGE.GRID_SIZE')}: {board.size}x{board.size}</p>
            <p className="text-stone-300 italic">"{board.narrative.synopsis}"</p>
          </div>

          {copied && (
            <div className="p-2.5 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold text-center animate-fadeIn">
              {t('SOCIAL.SHARE.COPIED_MSG')}
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={handleCopy}
              className="py-2.5 px-4 bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? t('SOCIAL.SHARE.COPIED_BTN') : t('SOCIAL.SHARE.COPY_BTN')}</span>
            </button>

            <button
              onClick={handleNativeShare}
              className="py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Share2 className="w-4 h-4" />
              <span>{t('SOCIAL.SHARE.SHARE_BTN')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
