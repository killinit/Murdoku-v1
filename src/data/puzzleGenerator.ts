import { CellCoord, Clue, Door, EraTheme, Furniture, Language, PuzzleBoard, Room, RuleMutator, Suspect } from '../types';
import { BASIC_12_AVATARS, getAvatarSvgBySeed, svgToDataUrl } from './avatars';
import { FURNITURE_COLLECTION } from './furnitureCollection';
import { translateFurniture, translateRoom } from './translations';

type RoomCategory = 'bedroom' | 'living' | 'kitchen' | 'dining' | 'bathroom' | 'hallway' | 'office' | 'general' | 'outdoor';

// Room Theme presets
const NORMAL_ROOMS: Array<{ name: string; color: string; bgPattern: string; category: RoomCategory }> = [
  { name: 'Kitchen', color: 'bg-emerald-900/20 border-emerald-800/40 text-emerald-700 dark:text-emerald-300', bgPattern: 'tile', category: 'kitchen' },
  { name: 'Living Room', color: 'bg-amber-900/20 border-amber-800/40 text-amber-700 dark:text-amber-300', bgPattern: 'wood', category: 'living' },
  { name: 'Dining Room', color: 'bg-orange-900/20 border-orange-800/40 text-orange-700 dark:text-orange-300', bgPattern: 'wood', category: 'dining' },
  { name: 'Bedroom', color: 'bg-purple-900/20 border-purple-800/40 text-purple-700 dark:text-purple-300', bgPattern: 'carpet', category: 'bedroom' },
  { name: 'Bathroom', color: 'bg-cyan-950/30 border-cyan-800/40 text-cyan-300', bgPattern: 'tile', category: 'bathroom' },
  { name: 'Hallway', color: 'bg-stone-800/30 border-stone-700/50 text-stone-300', bgPattern: 'stone', category: 'hallway' },
  { name: 'Office', color: 'bg-indigo-900/20 border-indigo-800/40 text-indigo-700 dark:text-indigo-300', bgPattern: 'wood', category: 'office' }
];

const ROOM_THEMES: Record<
  EraTheme,
  Array<{ name: string; color: string; bgPattern: string; category: RoomCategory }>
> = {
  poirot: NORMAL_ROOMS,
  sherlock: NORMAL_ROOMS,
  modern: NORMAL_ROOMS,
  retro90s: NORMAL_ROOMS,
  custom: NORMAL_ROOMS
};

// Suspect alphabet pool (A-O + V)
const SUSPECT_NAMES = [
  { letter: 'A', name: 'Alexander', color: 'border-blue-500 bg-blue-500/10 text-blue-500' },
  { letter: 'B', name: 'Bella', color: 'border-emerald-500 bg-emerald-500/10 text-emerald-500' },
  { letter: 'C', name: 'Carol', color: 'border-purple-500 bg-purple-500/10 text-purple-500' },
  { letter: 'D', name: 'Dalia', color: 'border-amber-500 bg-amber-500/10 text-amber-500' },
  { letter: 'E', name: 'Evangeline', color: 'border-rose-500 bg-rose-500/10 text-rose-500' },
  { letter: 'F', name: 'Felix', color: 'border-cyan-500 bg-cyan-500/10 text-cyan-500' },
  { letter: 'G', name: 'Gabriel', color: 'border-indigo-500 bg-indigo-500/10 text-indigo-500' },
  { letter: 'H', name: 'Helena', color: 'border-pink-500 bg-pink-500/10 text-pink-500' },
  { letter: 'I', name: 'Isaac', color: 'border-teal-500 bg-teal-500/10 text-teal-500' },
  { letter: 'J', name: 'Jasmine', color: 'border-orange-500 bg-orange-500/10 text-orange-500' },
  { letter: 'K', name: 'Klaus', color: 'border-lime-500 bg-lime-500/10 text-lime-500' },
  { letter: 'L', name: 'Luna', color: 'border-sky-500 bg-sky-500/10 text-sky-500' },
  { letter: 'M', name: 'Marcus', color: 'border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-500' },
  { letter: 'N', name: 'Nadia', color: 'border-violet-500 bg-violet-500/10 text-violet-500' },
  { letter: 'O', name: 'Oliver', color: 'border-yellow-500 bg-yellow-500/10 text-yellow-500' },
  { letter: 'V', name: 'Viraj', color: 'border-red-600 bg-red-600/20 text-red-600' }
];

export function generateProceduralPuzzle(
  era: EraTheme,
  size: number = 5,
  language: Language = 'en',
  customPrompt: string = '',
  difficultyLevel: number = 1,
  requestedSuspectCount?: number,
  avatarStyle: string = 'preset12'
): PuzzleBoard {
  // Clamp size between 5 and 16
  const gridSize = Math.min(16, Math.max(5, size));
  const seed = `${era}-${gridSize}-${Date.now()}`;

  // 1. Prepare Suspects
  const numSuspects = requestedSuspectCount && requestedSuspectCount >= 3
    ? Math.min(gridSize, requestedSuspectCount)
    : gridSize;

  const suspectsList: Suspect[] = [];

  for (let i = 0; i < numSuspects - 1; i++) {
    const s = SUSPECT_NAMES[i % (SUSPECT_NAMES.length - 1)];

    let avatarSvg = '';
    if (avatarStyle === 'preset12') {
      avatarSvg = svgToDataUrl(BASIC_12_AVATARS[i % BASIC_12_AVATARS.length].svg);
    } else if (avatarStyle === 'cyber') {
      avatarSvg = `https://api.dicebear.com/7.x/bottts/svg?seed=${s.name}-${seed}`;
    } else {
      avatarSvg = getAvatarSvgBySeed(s.name, i);
    }

    suspectsList.push({
      id: `suspect-${s.letter}`,
      letter: s.letter,
      name: s.name,
      role: 'suspect',
      avatar: avatarSvg,
      color: s.color,
      bio: language === 'pl'
        ? `Podejrzany/a ${s.name} (${s.letter}) obecny/a podczas zdarzenia.`
        : `Suspect ${s.name} (${s.letter}) present during the evening.`
    });
  }

  // Victim is always 'V'
  const victimInfo = SUSPECT_NAMES[SUSPECT_NAMES.length - 1];
  const victimAvatar = avatarStyle === 'preset12'
    ? svgToDataUrl(BASIC_12_AVATARS[11].svg)
    : `https://api.dicebear.com/7.x/bottts/svg?seed=Victim-${seed}`;

  const victimSuspect: Suspect = {
    id: `suspect-V`,
    letter: 'V',
    name: victimInfo.name,
    role: 'victim',
    avatar: victimAvatar,
    color: victimInfo.color,
    bio: language === 'pl'
      ? `Ofiara znaleziona na miejscu zdarzenia.`
      : `The Victim found at the scene.`
  };

  suspectsList.push(victimSuspect);

  // Pick Murderer from non-victim suspects
  const murdererIndex = Math.floor(Math.random() * (numSuspects - 1));
  const murdererSuspect = suspectsList[murdererIndex];

  // 2. Generate Rooms (Voronoi-style clustering for any grid size 5x5 up to 16x16)
  const roomThemes = ROOM_THEMES[era] || ROOM_THEMES.poirot;
  const targetRoomCount = Math.min(roomThemes.length, Math.max(4, Math.floor(gridSize * 0.65)));

  const rooms: Room[] = [];
  const roomSeeds: { row: number; col: number; roomIdx: number }[] = [];

  for (let r = 0; r < targetRoomCount; r++) {
    const theme = roomThemes[r % roomThemes.length];
    rooms.push({
      id: `room-${r + 1}`,
      name: translateRoom(theme.name, language),
      color: theme.color,
      bgPattern: theme.bgPattern,
      cells: [],
      furniture: []
    });

    // Place random seeds for Voronoi room assignment
    roomSeeds.push({
      row: Math.floor(Math.random() * gridSize),
      col: Math.floor(Math.random() * gridSize),
      roomIdx: r
    });
  }

  // Assign each cell to nearest room seed
  const gridCells: {
    row: number;
    col: number;
    roomId: string;
    roomName: string;
    floorColor: string;
    bgPattern: string;
    furniture?: Furniture;
    occupiable: boolean;
  }[][] = [];

  for (let r = 0; r < gridSize; r++) {
    gridCells[r] = [];
    for (let c = 0; c < gridSize; c++) {
      let minDist = Infinity;
      let closestRoomIdx = 0;

      roomSeeds.forEach(seed => {
        const dist = Math.abs(seed.row - r) + Math.abs(seed.col - c);
        if (dist < minDist) {
          minDist = dist;
          closestRoomIdx = seed.roomIdx;
        }
      });

      const assignedRoom = rooms[closestRoomIdx];
      assignedRoom.cells.push({ row: r, col: c });

      gridCells[r][c] = {
        row: r,
        col: c,
        roomId: assignedRoom.id,
        roomName: assignedRoom.name,
        floorColor: assignedRoom.color,
        bgPattern: assignedRoom.bgPattern,
        occupiable: true
      };
    }
  }

  // 3. Place Multi-tile & Single-tile Furniture in Rooms
  // Mark cells as occupiable: false when non-occupiable furniture (wardrobe, dining table, kitchen counter, bookshelf, fireplace) is placed!
  const furnitureList: Furniture[] = [];
  let furnIdCounter = 1;

  rooms.forEach((rm, idx) => {
    if (rm.cells.length === 0) return;

    const roomCat = rm.category || 'general';
    const possibleFurn = FURNITURE_COLLECTION.filter(f => f.category === roomCat || f.category === 'general');
    
    // We try to place up to 2-3 pieces of furniture per room
    const furnToPlace = [];

    // RULES
    if (roomCat === 'kitchen') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'countertop') || possibleFurn[0]);
      furnToPlace.push(possibleFurn.find(f => f.id === 'fridge') || possibleFurn[0]);
      // randomly add more
      if (Math.random() > 0.5) furnToPlace.push(possibleFurn.find(f => f.id === 'stove') || possibleFurn[0]);
    } else if (roomCat === 'dining') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'dining_table') || possibleFurn[0]);
      // randomly add chair ONLY if table is added
      if (Math.random() > 0.2) furnToPlace.push(possibleFurn.find(f => f.id === 'dining_chair') || possibleFurn[0]);
    } else if (roomCat === 'bedroom') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'bed_double') || possibleFurn.find(f => f.id === 'bed_single') || possibleFurn[0]);
      if (Math.random() > 0.5) furnToPlace.push(possibleFurn.find(f => f.id === 'wardrobe') || possibleFurn[0]);
    } else if (roomCat === 'bathroom') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'toilet') || possibleFurn[0]);
      if (Math.random() > 0.3) furnToPlace.push(possibleFurn.find(f => f.id === 'bathtub') || possibleFurn.find(f => f.id === 'shower') || possibleFurn[0]);
    } else if (roomCat === 'living') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'sofa') || possibleFurn[0]);
      if (Math.random() > 0.5) furnToPlace.push(possibleFurn.find(f => f.id === 'tv_stand') || possibleFurn[0]);
    } else if (roomCat === 'office') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'desk') || possibleFurn[0]);
      if (Math.random() > 0.2) furnToPlace.push(possibleFurn.find(f => f.id === 'office_chair') || possibleFurn[0]);
    } else if (roomCat === 'hallway') {
      furnToPlace.push(possibleFurn.find(f => f.id === 'shoe_bench') || possibleFurn[0]);
      if (Math.random() > 0.5) furnToPlace.push(possibleFurn.find(f => f.id === 'coat_hanger') || possibleFurn[0]);
    } else {
      furnToPlace.push(possibleFurn.length > 0 ? possibleFurn[Math.floor(Math.random() * possibleFurn.length)] : FURNITURE_COLLECTION[0]);
    }

    // Try placing each selected furniture
    furnToPlace.forEach(furnDef => {
      if (!furnDef) return;
      
      const isRotatable = true;
      // Pick random rotations: 0, 90, 180, 270
      const rotation = [0, 90, 180, 270][Math.floor(Math.random() * 4)];
      
      const isSwapped = rotation === 90 || rotation === 270;
      const actualRowSpan = isSwapped ? (furnDef.colSpan || 1) : (furnDef.rowSpan || 1);
      const actualColSpan = isSwapped ? (furnDef.rowSpan || 1) : (furnDef.colSpan || 1);

      let validOrigins = rm.cells.filter(cell => {
        for (let dr = 0; dr < actualRowSpan; dr++) {
          for (let dc = 0; dc < actualColSpan; dc++) {
            const nr = cell.row + dr;
            const nc = cell.col + dc;
            if (nr >= gridSize || nc >= gridSize) return false;
            if (gridCells[nr][nc].roomId !== rm.id) return false;
            if (gridCells[nr][nc].furniture) return false;
          }
        }
        return true;
      });

      if (validOrigins.length === 0) return; // skip if no space

      // Random origin
      const originCell = validOrigins[Math.floor(Math.random() * validOrigins.length)];

      const furnObj: Furniture = {
        id: `furniture-${furnIdCounter++}`,
        name: translateFurniture(furnDef.name, language),
        icon: furnDef.icon,
        occupiable: furnDef.occupiable, // True for chair/bed/sofa; False for wardrobe/table/counter/fireplace
        row: originCell.row,
        col: originCell.col,
        rowSpan: actualRowSpan,
        colSpan: actualColSpan,
        svgIcon: furnDef.svgIcon,
        type: furnDef.type,
        rotation: rotation
      };

      rm.furniture.push(furnObj);
      furnitureList.push(furnObj);

      for (let dr = 0; dr < furnObj.rowSpan; dr++) {
        for (let dc = 0; dc < furnObj.colSpan; dc++) {
          const nr = originCell.row + dr;
          const nc = originCell.col + dc;
          if (nr < gridSize && nc < gridSize) {
            gridCells[nr][nc].furniture = furnObj;
            if (!furnDef.occupiable) {
              gridCells[nr][nc].occupiable = false; // NON-OCCUPIABLE FURNITURE BLOCKS SUSPECT
            }
          }
        }
      }
    });
  });

  // 4. Generate Doors between Adjacent Rooms
  const doors: Door[] = [];
  let doorIdCounter = 1;

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const currentRoomId = gridCells[r][c].roomId;

      if (c + 1 < gridSize && gridCells[r][c + 1].roomId !== currentRoomId) {
        if (!doors.some(d => d.row === r && d.col === c && d.wall === 'right')) {
          doors.push({
            id: `door-${doorIdCounter++}`,
            fromRoomId: currentRoomId,
            toRoomId: gridCells[r][c + 1].roomId,
            wall: 'right',
            row: r,
            col: c
          });
        }
      }

      if (r + 1 < gridSize && gridCells[r + 1][c].roomId !== currentRoomId) {
        if (!doors.some(d => d.row === r && d.col === c && d.wall === 'bottom')) {
          doors.push({
            id: `door-${doorIdCounter++}`,
            fromRoomId: currentRoomId,
            toRoomId: gridCells[r + 1][c].roomId,
            wall: 'bottom',
            row: r,
            col: c
          });
        }
      }
    }
  }

  // 5. Generate Solution: Place suspects ONLY on occupiable: true cells, ensuring 1 per row & col
  const solution: Record<string, CellCoord> = {};
  const activeSuspects = suspectsList;

  const rowsUsed = new Set<number>();
  const colsUsed = new Set<number>();

  activeSuspects.forEach(suspect => {
    let placed = false;

    for (let r = 0; r < gridSize; r++) {
      if (rowsUsed.has(r)) continue;
      for (let c = 0; c < gridSize; c++) {
        if (colsUsed.has(c)) continue;

        // Check if cell is occupiable
        if (gridCells[r][c].occupiable) {
          solution[suspect.id] = { row: r, col: c };
          rowsUsed.add(r);
          colsUsed.add(c);
          placed = true;
          break;
        }
      }
      if (placed) break;
    }

    // Fallback if strict occupiable cells were full
    if (!placed) {
      for (let r = 0; r < gridSize; r++) {
        if (rowsUsed.has(r)) continue;
        for (let c = 0; c < gridSize; c++) {
          if (colsUsed.has(c)) continue;
          gridCells[r][c].occupiable = true; // Make cell occupiable
          solution[suspect.id] = { row: r, col: c };
          rowsUsed.add(r);
          colsUsed.add(c);
          placed = true;
          break;
        }
        if (placed) break;
      }
    }
  });

  // 6. Generate Clues based on Solution
  const clues: Clue[] = [];
  let clueIdCounter = 1;

  // Clue 1: Key Murder Clue: Murderer was alone with the Victim
  const victimPos = solution[victimSuspect.id];
  const murdererPos = solution[murdererSuspect.id];
  const victimRoom = gridCells[victimPos.row][victimPos.col].roomName;

  clues.push({
    id: `clue-${clueIdCounter++}`,
    suspectId: murdererSuspect.id,
    type: 'alone_with',
    text: language === 'pl'
      ? `${murdererSuspect.name} (${murdererSuspect.letter}) przebywał(a) sam na sam z ${victimSuspect.name} (${victimSuspect.letter}) w pomieszczeniu ${victimRoom}.`
      : `${murdererSuspect.name} (${murdererSuspect.letter}) was alone with ${victimSuspect.name} (${victimSuspect.letter}) in the ${victimRoom}.`,
    targetSuspectId: victimSuspect.id,
    roomName: victimRoom
  });

  // Clues for other suspects
  activeSuspects.forEach(s => {
    if (s.id === murdererSuspect.id || s.id === victimSuspect.id) return;

    const pos = solution[s.id];
    if (!pos) return;

    const cellRoom = gridCells[pos.row][pos.col];
    const roomFurn = cellRoom.furniture;

    if (roomFurn) {
      clues.push({
        id: `clue-${clueIdCounter++}`,
        suspectId: s.id,
        type: 'sitting_on',
        text: language === 'pl'
          ? `${s.name} (${s.letter}) znajdował(a) się przy ${roomFurn.name} w pomieszczeniu ${cellRoom.roomName}.`
          : `${s.name} (${s.letter}) was at the ${roomFurn.name} in the ${cellRoom.roomName}.`,
        furnitureName: roomFurn.name,
        roomName: cellRoom.roomName
      });
    } else {
      clues.push({
        id: `clue-${clueIdCounter++}`,
        suspectId: s.id,
        type: 'in_room',
        text: language === 'pl'
          ? `${s.name} (${s.letter}) przebywał(a) w pomieszczeniu ${cellRoom.roomName}.`
          : `${s.name} (${s.letter}) was in the ${cellRoom.roomName}.`,
        roomName: cellRoom.roomName
      });
    }
  });

  // Add Row & Column Clues
  if (activeSuspects.length > 2) {
    const sA = activeSuspects[0];
    const sB = activeSuspects[1];
    const posA = solution[sA.id];
    const posB = solution[sB.id];

    if (posA && posB) {
      if (posA.col < posB.col) {
        clues.push({
          id: `clue-${clueIdCounter++}`,
          suspectId: sA.id,
          type: 'west_of',
          text: language === 'pl'
            ? `${sA.name} (${sA.letter}) znajdował(a) się w kolumnie na zachód od ${sB.name} (${sB.letter}).`
            : `${sA.name} (${sA.letter}) was in a column west of ${sB.name} (${sB.letter}).`,
          targetSuspectId: sB.id
        });
      } else {
        clues.push({
          id: `clue-${clueIdCounter++}`,
          suspectId: sB.id,
          type: 'west_of',
          text: language === 'pl'
            ? `${sB.name} (${sB.letter}) znajdował(a) się w kolumnie na zachód od ${sA.name} (${sA.letter}).`
            : `${sB.name} (${sB.letter}) was in a column west of ${sA.name} (${sA.letter}).`,
          targetSuspectId: sA.id
        });
      }
    }
  }

  // 7. Shifting Rule Mutators
  const mutators: RuleMutator[] = [
    {
      id: 'furniture_blocking',
      name: language === 'pl' ? 'Przeszkody Meblowe' : 'Furniture Obstacles',
      description: language === 'pl'
        ? 'Meble niezajmowalne (szafy, stoły, blaty, kominki) blokują pozycje podejrzanych!'
        : 'Non-occupiable furniture (wardrobes, tables, counters, fireplaces) blocks suspect placement!',
      icon: '🚪'
    }
  ];

  // 8. Narrative Title & Synopsis
  const firstRoomName = rooms[0]?.name || (language === 'pl' ? 'Posiadłości' : 'Estate');
  const narrative = {
    title: customPrompt.trim()
      ? customPrompt.slice(0, 40)
      : (language === 'pl' ? `Tajemnica: ${firstRoomName}` : `The Mystery of ${firstRoomName}`),
    synopsis: language === 'pl'
      ? `Mglistej nocy w ${firstRoomName}, ${victimSuspect.name} został(a) znaleziony/a bez życia. ${activeSuspects.length - 1} podejrzanych przebywało na planie ${gridSize}x${gridSize}. Dedykuj, kto gdzie przebywał!`
      : `On a foggy night in the ${firstRoomName}, ${victimSuspect.name} was found lifeless. ${activeSuspects.length - 1} suspects were present across the ${gridSize}x${gridSize} floor plan. Deduce who was where!`,
    victimStory: language === 'pl'
      ? `${victimSuspect.name} po raz ostatni widziano w pobliżu ${firstRoomName}.`
      : `${victimSuspect.name} was last seen near the ${firstRoomName}.`,
    interrogationQuotes: {
      [murdererSuspect.id]: language === 'pl'
        ? `"Zapewniam Panie Detektywie, nie było mnie w pobliżu ${victimRoom}, gdy to się stało!"`
        : `"I assure you Detective, I was nowhere near the ${victimRoom} when it happened!"`,
      [victimSuspect.id]: language === 'pl'
        ? `"Nawet nie wiem, skąd nadszedł cios..."`
        : `"I never saw it coming..."`
    },
    resolution: language === 'pl'
      ? `To był(a) ${murdererSuspect.name}! Przebywał(a) w pomieszczeniu ${victimRoom} razem z ${victimSuspect.name}!`
      : `It was ${murdererSuspect.name}! They were trapped in the ${victimRoom} with ${victimSuspect.name}!`,
    detectiveName: language === 'pl' ? 'Inspektor' : 'Inspector'
  };

  return {
    id: seed,
    seed,
    title: narrative.title,
    era,
    language,
    size: gridSize,
    suspectCount: numSuspects,
    avatarStyle,
    grid: gridCells,
    rooms,
    doors,
    furnitureList,
    suspects: activeSuspects,
    victimId: victimSuspect.id,
    murdererId: murdererSuspect.id,
    solution,
    clues,
    narrative,
    mutators,
    difficultyRating: difficultyLevel,
    createdAt: new Date().toISOString()
  };
}
