import { AnimatePresence, motion } from 'motion/react';
import React, { useRef, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { Door, Furniture, Language, PlayerState, PuzzleBoard, Suspect } from '../types';
import { useTranslation } from '../i18n';

interface MurdokuBoardProps {
  board: PuzzleBoard;
  playerState: PlayerState;
  onCellClick: (row: number, col: number) => void;
  onPaintCell: (row: number, col: number) => void;
  onDropSuspect?: (row: number, col: number, suspectLetter: string) => void;
  onLongPressCell?: (row: number, col: number) => void;
  language?: Language;
}

export const MurdokuBoard: React.FC<MurdokuBoardProps> = ({
  board,
  playerState,
  onCellClick,
  onPaintCell,
  onDropSuspect,
  onLongPressCell,
  language = 'en'
}) => {
  const { t } = useTranslation();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
  const [dragOverCell, setDragOverCell] = useState<{ row: number; col: number } | null>(null);

  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerHaptic = (pattern: number[]) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  };

  const getSuspectByLetter = (letter: string): Suspect | undefined => {
    return board.suspects.find(s => s.letter === letter);
  };

  const handlePointerDown = (row: number, col: number) => {
    setIsMouseDown(true);
    triggerHaptic([12]);
    longPressTimerRef.current = setTimeout(() => {
      if (onLongPressCell) {
        triggerHaptic([30, 20, 30]);
        onLongPressCell(row, col);
      }
    }, 450);
  };

  const handlePointerEnter = (row: number, col: number) => {
    setHoveredCell({ row, col });
    if (isMouseDown) {
      triggerHaptic([8]);
      onPaintCell(row, col);
    }
  };

  const handlePointerUp = () => {
    setIsMouseDown(false);
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const gridDimension = board.size;

  // Helper for floor background styles
  const getFloorStyle = (bgPattern?: string) => {
    switch (bgPattern) {
      case 'wood':
        return {
          backgroundColor: '#d97706',
          backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)',
          backgroundSize: '12px 100%'
        };
      case 'carpet':
        return {
          backgroundColor: '#991b1b',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '6px 6px'
        };
      case 'marble':
        return {
          backgroundColor: '#e2e8f0',
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '8px 8px'
        };
      case 'tatami':
        return {
          backgroundColor: '#d8c292'
        };
      default:
        return {
          backgroundColor: '#f6d59f'
        };
    }
  };

  // Find room bounds (minRow, maxRow, minCol, maxCol) for full room label positioning
  const roomLabelBounds = React.useMemo(() => {
    const bounds: Record<string, { minRow: number; maxRow: number; minCol: number; maxCol: number; roomName: string }> = {};
    board.rooms.forEach(rm => {
      if (!rm.cells || rm.cells.length === 0) return;
      let minRow = 999, maxRow = -1, minCol = 999, maxCol = -1;
      rm.cells.forEach(c => {
        if (c.row < minRow) minRow = c.row;
        if (c.row > maxRow) maxRow = c.row;
        if (c.col < minCol) minCol = c.col;
        if (c.col > maxCol) maxCol = c.col;
      });
      bounds[rm.id] = { minRow, maxRow, minCol, maxCol, roomName: rm.name };
    });
    return bounds;
  }, [board]);

  // Collect all unique furniture items
  const allFurniture = React.useMemo(() => {
    if (board.furnitureList && board.furnitureList.length > 0) {
      return board.furnitureList;
    }
    const list: Furniture[] = [];
    const seen = new Set<string>();
    board.grid.forEach(rowCells => {
      rowCells.forEach(cell => {
        if (cell.furniture) {
          const furn = cell.furniture;
          if (furn.row === cell.row && furn.col === cell.col && !seen.has(furn.id)) {
            seen.add(furn.id);
            list.push(furn);
          }
        }
      });
    });
    return list;
  }, [board]);

  // Collect all placed suspect tokens
  const placedEntries = React.useMemo(() => {
    return Object.entries(playerState.placed).map(([key, letter]) => {
      const [rStr, cStr] = key.split(',');
      const row = parseInt(rStr, 10);
      const col = parseInt(cStr, 10);
      const suspect = getSuspectByLetter(letter as string);
      return { key, row, col, letter, suspect };
    });
  }, [playerState.placed, board.suspects]);

  // Currently hovered cell data
  const hoveredCellData = hoveredCell ? board.grid[hoveredCell.row]?.[hoveredCell.col] : null;
  const hoveredFurniture = hoveredCellData?.furniture;
  const isHoveredNonOccupiable = hoveredCellData?.occupiable === false;

  return (
    <div className="relative w-full max-w-2xl mx-auto flex flex-col items-center select-none space-y-2">
      {/* Zoom Controls Toolbar */}
      <div className="w-full flex items-center justify-between bg-stone-900 border border-stone-800 rounded-xl px-3 py-1.5 shadow-md text-xs">
        <div className="flex items-center gap-1.5 font-bold">
          <span className="text-stone-300">
            {t('GAME.BOARD.PLANS')}: {gridDimension}x{gridDimension} ({gridDimension * gridDimension} {t('GAME.BOARD.CELLS')})
          </span>
        </div>

        <div className="flex items-center gap-1 bg-stone-950 border border-stone-800 p-1 rounded-xl shadow-md">
          <button
            type="button"
            onClick={() => setZoomScale(s => Math.min(1.8, s + 0.15))}
            className="p-1 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-all"
            title={t('GAME.BOARD.ZOOM_IN')}
          >
            <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <span className="text-[11px] font-black text-amber-400 px-1">{Math.round(zoomScale * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoomScale(s => Math.max(0.7, s - 0.15))}
            className="p-1 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-all"
            title={t('GAME.BOARD.ZOOM_OUT')}
          >
            <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomScale(1)}
            className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-all ml-1 border-l border-stone-800"
            title={t('GAME.BOARD.RESET_ZOOM')}
          >
            <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* Furniture Inspector Tooltip Banner (Space always reserved to prevent layout jumps) */}
      <div className={`w-full bg-stone-900 border border-amber-500/40 rounded-xl px-3 py-2 flex items-center justify-between text-xs text-amber-200 shadow-lg transition-all duration-200`}>
        {hoveredFurniture ? (
          <>
            <div className="flex items-center gap-2">
              <span className="text-lg">{hoveredFurniture.icon}</span>
              <span className="font-extrabold text-amber-100">{hoveredFurniture.name}</span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                hoveredFurniture.occupiable
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                  : 'bg-red-950 text-red-300 border border-red-500/40'
              }`}
            >
              {hoveredFurniture.occupiable
                ? (language === 'pl' ? '✓ Mebel Wolny (Można stawiać)' : '✓ Seats Suspects')
                : (language === 'pl' ? '🚫 Mebel Zablokowany (Zakaz)' : '🚫 Blocks Placement')}
            </span>
          </>
        ) : (
          <div className="flex items-center gap-2 text-stone-400 w-full justify-center opacity-80">
            <span className="text-lg">🔎</span>
            <span className="font-bold">{language === 'pl' ? 'Najedź na mebel, aby zobaczyć szczegóły' : 'Hover over furniture to see details'}</span>
          </div>
        )}
      </div>

      {/* Main Board Container */}
      <div
        className="w-full overflow-hidden rounded-2xl border-4 sm:border-8 border-black bg-black shadow-2xl p-0.5 sm:p-1 relative"
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          setIsMouseDown(false);
          setHoveredCell(null);
          setDragOverCell(null);
        }}
      >
        <div
          style={{ transform: `scale(${zoomScale})`, transformOrigin: 'top center' }}
          className="transition-transform duration-200 w-full aspect-square relative bg-black"
        >
          {/* Main Grid Stack Container */}
          <div className="w-full h-full relative">

            {/* LAYER 1: FLOOR CELLS GRID (z-0) */}
            <div
              className="grid w-full h-full relative z-0"
              style={{
                gridTemplateColumns: `repeat(${gridDimension}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridDimension}, minmax(0, 1fr))`
              }}
            >
              {board.grid.map((rowCells, r) =>
                rowCells.map((cell, c) => {
                  const key = `${r},${c}`;
                  const isImpossible = playerState.impossible[key];
                  const cellNotes = playerState.notes[key] || [];

                  const topDiff = r > 0 && board.grid[r - 1][c].roomId !== cell.roomId;
                  const bottomDiff = r < gridDimension - 1 && board.grid[r + 1][c].roomId !== cell.roomId;
                  const leftDiff = c > 0 && board.grid[r][c - 1].roomId !== cell.roomId;
                  const rightDiff = c < gridDimension - 1 && board.grid[r][c + 1].roomId !== cell.roomId;

                  const isTopEdge = r === 0;
                  const isBottomEdge = r === gridDimension - 1;
                  const isLeftEdge = c === 0;
                  const isRightEdge = c === gridDimension - 1;

                  return (
                    <div
                      key={key}
                      onPointerDown={() => handlePointerDown(r, c)}
                      onPointerEnter={() => handlePointerEnter(r, c)}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        setDragOverCell({ row: r, col: c });
                      }}
                      onDragLeave={() => setDragOverCell(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverCell(null);
                        const letter = e.dataTransfer.getData('suspectLetter') || e.dataTransfer.getData('text/plain');
                        if (letter && onDropSuspect) {
                          onDropSuspect(r, c, letter);
                        }
                      }}
                      onClick={() => {
                        if (longPressTimerRef.current) {
                          clearTimeout(longPressTimerRef.current);
                          longPressTimerRef.current = null;
                        }
                        onCellClick(r, c);
                      }}
                      style={getFloorStyle(cell.bgPattern)}
                      className={`relative p-0.5 flex flex-col items-center justify-center cursor-pointer transition-colors ${
                        topDiff || isTopEdge ? 'border-t-4 border-t-black' : 'border-t border-t-black/20'
                      } ${
                        bottomDiff || isBottomEdge ? 'border-b-4 border-b-black' : 'border-b border-b-black/20'
                      } ${
                        leftDiff || isLeftEdge ? 'border-l-4 border-l-black' : 'border-l border-l-black/20'
                      } ${
                        rightDiff || isRightEdge ? 'border-r-4 border-r-black' : 'border-r border-r-black/20'
                      } hover:brightness-[1.03]`}
                    >
                      {/* Cell Annotations: Impossible X or Notes */}
                      {isImpossible ? (
                        <div className="text-red-600 font-black text-2xl sm:text-3xl opacity-90 z-0 drop-shadow pointer-events-none">
                          ✕
                        </div>
                      ) : !playerState.placed[key] ? (
                        <div className="grid grid-cols-2 gap-0.5 w-full h-full p-0.5 opacity-90 pointer-events-none z-0">
                          {board.suspects.map(s => {
                            const hasNote = cellNotes.includes(s.letter);
                            return (
                              <span
                                key={s.id}
                                className={`text-[9px] sm:text-[11px] font-black text-center flex items-center justify-center rounded-xs leading-none ${
                                  hasNote ? 'text-amber-900 bg-amber-400/80 font-black shadow-xs' : 'text-transparent'
                                }`}
                              >
                                {s.letter}
                              </span>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })
              )}
            </div>

            {/* LAYER 2: FURNITURE OVERLAY (z-10, pointer-events-none) */}
            <div className="absolute inset-0 pointer-events-none z-10">
              {allFurniture.map(f => {
                const colSpan = f.colSpan || 1;
                const rowSpan = f.rowSpan || 1;
                const leftPct = (f.col / gridDimension) * 100;
                const topPct = (f.row / gridDimension) * 100;
                const widthPct = (colSpan / gridDimension) * 100;
                const heightPct = (rowSpan / gridDimension) * 100;

                // Calculate text size based on span area so it grows
                const isMultiTile = (rowSpan * colSpan) > 1;
                const is2x2 = rowSpan === 2 && colSpan === 2;
                let textClass = "text-4xl sm:text-5xl"; // base for 1x1
                if (is2x2) textClass = "text-6xl sm:text-[5rem]";
                else if (isMultiTile) textClass = "text-5xl sm:text-6xl";

                return (
                  <div
                    key={f.id || `furn-${f.row}-${f.col}`}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      width: `${widthPct}%`,
                      height: `${heightPct}%`
                    }}
                    className="flex items-center justify-center p-1 opacity-95 filter drop-shadow-md overflow-hidden"
                  >
                    <div style={{ transform: `rotate(${f.rotation || 0}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                      {f.svgIcon ? (
                        <div
                          className="w-full h-full max-w-[95%] max-h-[95%] flex items-center justify-center filter drop-shadow-lg"
                          dangerouslySetInnerHTML={{ __html: f.svgIcon }}
                        />
                      ) : (
                        <span className={`${textClass} drop-shadow-md transition-all duration-200`}>{f.icon}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* LAYER 3: DOORS OVERLAY (z-20, pointer-events-none) */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {board.doors?.map((door, idx) => {
                let leftPct = 0;
                let topPct = 0;

                if (door.wall === 'right') {
                  leftPct = ((door.col + 1) / gridDimension) * 100;
                  topPct = ((door.row + 0.5) / gridDimension) * 100;
                } else if (door.wall === 'bottom') {
                  leftPct = ((door.col + 0.5) / gridDimension) * 100;
                  topPct = ((door.row + 1) / gridDimension) * 100;
                } else if (door.wall === 'left') {
                  leftPct = (door.col / gridDimension) * 100;
                  topPct = ((door.row + 0.5) / gridDimension) * 100;
                } else if (door.wall === 'top') {
                  leftPct = ((door.col + 0.5) / gridDimension) * 100;
                  topPct = (door.row / gridDimension) * 100;
                }

                return (
                  <div
                    key={door.id || `door-${idx}`}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    className="w-3.5 h-4 sm:w-4 sm:h-5 bg-amber-800 border-2 border-black rounded-xs shadow-md flex items-center justify-center"
                  >
                    <span className="text-[7px] sm:text-[8px] text-amber-200 font-bold select-none">🚪</span>
                  </div>
                );
              })}
            </div>

            {/* LAYER 4: ROOM LABELS OVERLAY (z-25, pointer-events-none) */}
            <div className="absolute inset-0 pointer-events-none z-25 overflow-visible">
              {Object.entries(roomLabelBounds).map(([roomId, boundObj]) => {
                const b = boundObj as { minRow: number; maxRow: number; minCol: number; maxCol: number; roomName: string };
                const leftPct = (b.minCol / gridDimension) * 100;
                const topPct = (b.maxRow / gridDimension) * 100;
                const widthPct = ((b.maxCol - b.minCol + 1) / gridDimension) * 100;
                const heightPct = (1 / gridDimension) * 100;

                return (
                  <div
                    key={`room-label-${roomId}`}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      width: `${widthPct}%`,
                      height: `${heightPct}%`
                    }}
                    className="flex items-end justify-start p-0.5 sm:p-1 pointer-events-none overflow-visible"
                  >
                    <span className="font-black text-[9px] sm:text-[11px] md:text-[12px] tracking-wider uppercase text-stone-900 dark:text-stone-100 bg-white/80 dark:bg-stone-900/85 backdrop-blur-[2px] px-1.5 py-0.5 rounded-md shadow-sm border border-stone-300/80 dark:border-stone-700/80 font-sans whitespace-nowrap pointer-events-none">
                      {b.roomName}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* LAYER 5: SUSPECT BADGES & TOKENS OVERLAY (z-30) */}
            <div className="absolute inset-0 pointer-events-none z-30">
              <AnimatePresence>
                {placedEntries.map(({ key, row, col, letter, suspect }) => {
                  const leftPct = (col / gridDimension) * 100;
                  const topPct = (row / gridDimension) * 100;
                  const cellWidthPct = (1 / gridDimension) * 100;
                  const cellHeightPct = (1 / gridDimension) * 100;

                  return (
                    <motion.div
                      key={`placed-${key}-${letter}`}
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.3, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                      style={{
                        position: 'absolute',
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        width: `${cellWidthPct}%`,
                        height: `${cellHeightPct}%`
                      }}
                      className="flex items-start justify-start p-1 pointer-events-none"
                    >
                      <div className="px-1.5 py-0.5 bg-stone-900/95 text-white border-2 border-amber-400 rounded-lg shadow-2xl flex items-center gap-1 font-black transform scale-90 sm:scale-100">
                        {suspect?.avatar && (
                          <img
                            src={suspect.avatar}
                            alt={letter}
                            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-amber-400 bg-stone-800"
                          />
                        )}
                        <span className="text-xs sm:text-sm font-black text-amber-400">
                          {letter}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* LAYER 6: CELL HOVER & DRAG TARGET HIGHLIGHT RING (z-40, pointer-events-none) */}
            <div className="absolute inset-0 pointer-events-none z-40">
              {hoveredCell && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${(hoveredCell.col / gridDimension) * 100}%`,
                    top: `${(hoveredCell.row / gridDimension) * 100}%`,
                    width: `${(1 / gridDimension) * 100}%`,
                    height: `${(1 / gridDimension) * 100}%`
                  }}
                  className={`pointer-events-none shadow-md transition-all duration-75 rounded-xs flex items-center justify-center border-3 ${
                    isHoveredNonOccupiable
                      ? 'border-red-500 bg-red-500/25'
                      : 'border-blue-500 bg-blue-500/15'
                  }`}
                >
                  {isHoveredNonOccupiable && (
                    <span className="text-xs text-red-200 font-bold drop-shadow">🚫</span>
                  )}
                </div>
              )}
              {dragOverCell && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${(dragOverCell.col / gridDimension) * 100}%`,
                    top: `${(dragOverCell.row / gridDimension) * 100}%`,
                    width: `${(1 / gridDimension) * 100}%`,
                    height: `${(1 / gridDimension) * 100}%`
                  }}
                  className="border-3 border-emerald-400 bg-emerald-400/25 pointer-events-none shadow-lg rounded-xs"
                />
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
