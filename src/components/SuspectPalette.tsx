import { User } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../i18n';
import { Clue, Language, Suspect } from '../types';

interface SuspectPaletteProps {
  suspects: Suspect[];
  clues: Clue[];
  selectedSuspectId: string | null;
  onSelectSuspect: (suspectId: string) => void;
  language: Language;
}

export const SuspectPalette: React.FC<SuspectPaletteProps> = ({
  suspects,
  clues,
  selectedSuspectId,
  onSelectSuspect,
  language
}) => {
  const { t } = useTranslation();

  // Helper to highlight key words in bold like in screenshot
  const formatClueText = (text: string) => {
    // Bold common furniture / room / location terms
    const keywords = [
      'chair', 'krzesło', 'carpet', 'dywan', 'bed', 'łóżko', 'wardrobe', 'szafa',
      'table', 'stół', 'sofa', 'kanapa', 'plant', 'roślina', 'shrub', 'krzew',
      'Bedroom', 'Sypialnia', 'Dining Room', 'Jadalnia', 'Kitchen', 'Kuchnia',
      'Porch', 'Ganek', 'Front Yard', 'Ogród', 'Living Room', 'Salon',
      'only person', 'jedyna osoba', 'alone', 'sam', 'beside', 'obok', 'west of', 'east of'
    ];

    let formatted = text;
    keywords.forEach(word => {
      const reg = new RegExp(`\\b(${word})\\b`, 'gi');
      formatted = formatted.replace(reg, '**$1**');
    });

    const parts = formatted.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-extrabold text-stone-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-3">
      {/* Suspect Selector Horizontal Chips */}
      <div className="flex items-center justify-between px-1">
        <h3 className="font-extrabold text-xs uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
          <User className="w-4 h-4 text-red-500" />
          <span>{t('GAME.SUSPECTS.HEADER')} ({suspects.length})</span>
        </h3>
        <span className="text-[11px] text-stone-400 font-bold">
          {t('GAME.SUSPECTS.CLICK_SUSPECT')}
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {suspects.map(suspect => {
          const isSelected = selectedSuspectId === suspect.id;
          return (
            <button
              key={suspect.id}
              type="button"
              draggable={true}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', suspect.letter);
                e.dataTransfer.setData('suspectLetter', suspect.letter);
                e.dataTransfer.setData('suspectId', suspect.id);
                e.dataTransfer.effectAllowed = 'move';
              }}
              onClick={() => onSelectSuspect(suspect.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 transition-all shrink-0 cursor-grab active:cursor-grabbing ${
                isSelected
                  ? 'border-blue-600 bg-blue-600 text-white shadow-lg scale-105 font-extrabold'
                  : 'border-stone-800 bg-stone-900 text-stone-300 hover:bg-stone-800'
              }`}
            >
              <span className="font-black text-xs px-1.5 py-0.5 rounded bg-black/30">
                {suspect.letter}
              </span>
              <span className="text-xs font-bold">{suspect.name}</span>
            </button>
          );
        })}
      </div>

      {/* Clues Cards List matching Screenshot */}
      <div className="space-y-2.5 pt-1">
        {clues.map(clue => {
          const suspect = suspects.find(s => s.id === clue.suspectId);
          if (!suspect) return null;

          const isSelectedSuspectClue = selectedSuspectId === suspect.id;

          return (
            <div
              key={clue.id}
              draggable={true}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', suspect.letter);
                e.dataTransfer.setData('suspectLetter', suspect.letter);
                e.dataTransfer.setData('suspectId', suspect.id);
                e.dataTransfer.effectAllowed = 'move';
              }}
              onClick={() => onSelectSuspect(suspect.id)}
              className={`p-3 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-grab active:cursor-grabbing shadow-md ${
                isSelectedSuspectClue
                  ? 'bg-white border-blue-600 ring-2 ring-blue-500/50 scale-[1.01]'
                  : 'bg-white border-black hover:border-stone-800'
              }`}
            >
              {/* Avatar on Left */}
              {suspect.avatar && (
                <img
                  src={suspect.avatar}
                  alt={suspect.name}
                  className="w-10 h-10 rounded-full border-2 border-black bg-stone-800 shrink-0 object-cover mt-0.5"
                />
              )}

              <div className="flex-1 text-stone-900">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`font-black text-xs px-1.5 py-0.5 rounded border border-black ${suspect.color}`}>
                    {suspect.letter}
                  </span>
                  <span className="font-black text-sm italic tracking-tight text-stone-900">
                    {suspect.name}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-stone-800 leading-snug">
                  {clue.isObscured ? t('GAME.SUSPECTS.OBSCURED_CLUE') : formatClueText(clue.text)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
