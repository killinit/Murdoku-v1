import { Download, Printer, Shield, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../i18n';
import { Language, PuzzleBoard } from '../types';

interface PrintPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  board: PuzzleBoard;
  language: Language;
}

export const PrintPdfModal: React.FC<PrintPdfModalProps> = ({
  isOpen,
  onClose,
  board,
  language
}) => {
  if (!isOpen) return null;

  const { t } = useTranslation();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn print:p-0 print:bg-white print:static">
      <div className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl max-w-3xl w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-stone-900 dark:text-stone-100 print:max-h-none print:shadow-none print:border-none print:w-full print:p-0">
        {/* Modal Controls (Hidden during print) */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800 print:hidden">
          <div className="flex items-center gap-2">
            <Printer className="w-6 h-6 text-red-600" />
            <div>
              <h2 className="text-xl font-black">{t('PRINT.MODAL.TITLE')}</h2>
              <p className="text-xs text-stone-500">{t('PRINT.MODAL.INSTRUCTIONS')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t('PRINT.MODAL.DOWNLOAD_PDF')}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div id="printable-case-sheet" className="py-6 space-y-8 text-stone-900 bg-amber-50/40 p-6 rounded-xl border border-amber-200 print:p-0 print:bg-white print:border-none">
          {/* PAGE 1: Case File & Map */}
          <div className="space-y-6">
            {/* Header / Seal */}
            <div className="flex justify-between items-start border-b-2 border-stone-800 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-red-700">
                  CONFIDENTIAL DETECTIVE DOSSIER #{board.id.slice(-6)}
                </span>
                <h1 className="text-2xl font-black tracking-tight uppercase text-stone-900">
                  {board.narrative.title}
                </h1>
                <p className="text-xs font-serif text-stone-600 italic mt-1">
                  Detective Lead: {board.narrative.detectiveName} • Era: {board.era.toUpperCase()}
                </p>
              </div>
              <div className="text-right border-2 border-red-700 p-2 rounded text-red-700 font-extrabold text-xs uppercase tracking-wider">
                CLASSIFIED
              </div>
            </div>

            {/* Crime Synopsis */}
            <div className="bg-stone-100 p-4 rounded-lg border border-stone-300 space-y-1">
              <h3 className="font-bold text-xs uppercase tracking-wider text-stone-700">Crime Scene Briefing</h3>
              <p className="text-xs text-stone-800 leading-relaxed font-serif">
                {board.narrative.synopsis}
              </p>
            </div>

            {/* Crime Scene Grid Map */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-stone-700 mb-2">
                Floor Plan & Furniture Map ({board.size}x{board.size})
              </h3>
              <div
                className="grid gap-1 bg-stone-900 p-2 rounded-lg border-2 border-stone-800 max-w-md mx-auto aspect-square"
                style={{
                  gridTemplateColumns: `repeat(${board.size}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${board.size}, minmax(0, 1fr))`
                }}
              >
                {board.grid.map((rowCells, r) =>
                  rowCells.map((cell, c) => (
                    <div
                      key={`${r},${c}`}
                      className="bg-stone-800 border border-stone-700 rounded p-1 flex flex-col justify-between items-center relative text-white"
                    >
                      <span className="text-[9px] text-stone-400 font-mono self-start">
                        {String.fromCharCode(65 + r)}{c + 1}
                      </span>
                      {cell.furniture && (
                        <span className="text-sm">{cell.furniture.icon}</span>
                      )}
                      <span className="text-[8px] text-amber-300 font-bold truncate max-w-full">
                        {cell.roomName}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Suspects & Clues Table */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-stone-700 mb-2">
                Suspect Alibis & Testimonial Clues
              </h3>
              <div className="border border-stone-300 rounded-lg overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-stone-200 text-stone-800 font-bold border-b border-stone-300">
                      <th className="p-2 border-r border-stone-300 w-12 text-center">ID</th>
                      <th className="p-2 border-r border-stone-300 w-28">Name</th>
                      <th className="p-2 border-r border-stone-300 w-20">Role</th>
                      <th className="p-2">Witness Clue & Location Testimony</th>
                    </tr>
                  </thead>
                  <tbody>
                    {board.suspects.map(s => {
                      const sClues = board.clues.filter(c => c.suspectId === s.id);
                      return (
                        <tr key={s.id} className="border-b border-stone-200 font-serif">
                          <td className="p-2 border-r border-stone-200 text-center font-bold font-sans">
                            {s.letter}
                          </td>
                          <td className="p-2 border-r border-stone-200 font-bold">
                            {s.name}
                          </td>
                          <td className="p-2 border-r border-stone-200 capitalize font-bold text-red-700">
                            {s.role}
                          </td>
                          <td className="p-2 space-y-1">
                            {sClues.map(c => (
                              <div key={c.id}>• {c.text}</div>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notes Scratchpad */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-stone-700 mb-2">
                Detective Scratchpad / Elimination Matrix
              </h3>
              <div className="border border-stone-300 bg-white rounded-lg p-4 h-28 border-dashed flex items-center justify-center text-stone-400 text-xs italic">
                Use this grid matrix space for deduction scratchwork...
              </div>
            </div>
          </div>

          {/* PAGE 2: Sealed Confidential Solution */}
          <div className="pt-8 border-t-4 border-stone-800 space-y-4 page-break-before">
            <div className="flex items-center gap-2 text-red-700 font-black text-sm uppercase tracking-wider">
              <Shield className="w-5 h-5" />
              <span>SEALED CONFIDENTIAL SOLUTION KEY</span>
            </div>
            <div className="p-4 bg-red-950 text-stone-100 rounded-xl space-y-2 font-mono text-xs">
              <p className="font-bold text-amber-400">MURDER REVELATION:</p>
              <p>{board.narrative.resolution}</p>
              <div className="pt-2 border-t border-red-800 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(Object.entries(board.solution) as [string, { row: number; col: number }][]).map(([sId, coord]) => {
                  const s = board.suspects.find(sp => sp.id === sId);
                  return (
                    <div key={sId} className="bg-red-900/60 p-2 rounded">
                      <span className="font-bold text-amber-300">{s?.letter}: {s?.name}</span>
                      <div>Row {coord.row + 1}, Col {coord.col + 1}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
