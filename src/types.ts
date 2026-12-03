export type EraTheme = 'poirot' | 'sherlock' | 'modern' | 'retro90s' | 'custom';

export type Language = 'en' | 'es' | 'fr' | 'de' | 'pl' | 'ja' | 'it';

export interface CellCoord {
  row: number;
  col: number;
}

export interface Furniture {
  id: string;
  name: string;
  icon: string;
  occupiable: boolean;
  row: number;
  col: number;
  rowSpan?: number; // 1 or 2
  colSpan?: number; // 1 or 2
  svgIcon?: string;
  type?: string;
  rotation?: number;
}

export interface Door {
  id: string;
  fromRoomId: string;
  toRoomId?: string; // empty if exterior door
  wall: 'top' | 'bottom' | 'left' | 'right';
  row: number;
  col: number;
}

export interface Room {
  id: string;
  name: string;
  color: string;
  bgPattern: 'wood' | 'tile' | 'grass' | 'carpet' | 'stone' | string;
  category?: string;
  cells: CellCoord[];
  furniture: Furniture[];
}

export type ClueType =
  | 'beside'
  | 'alone'
  | 'alone_with'
  | 'empty_area'
  | 'corner'
  | 'diagonal'
  | 'row'
  | 'column'
  | 'west_of'
  | 'east_of'
  | 'north_of'
  | 'south_of'
  | 'in_room'
  | 'sitting_on'
  | 'only_on';

export interface Clue {
  id: string;
  suspectId: string;
  type: ClueType;
  text: string;
  targetSuspectId?: string;
  roomName?: string;
  furnitureName?: string;
  cellA?: CellCoord;
  isObscured?: boolean; // For Noir Mist mutator
}

export interface Suspect {
  id: string;
  letter: string;
  name: string;
  role: 'victim' | 'suspect';
  avatar: string;
  color: string;
  bio: string;
  motive?: string;
}

export interface RuleMutator {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Narrative {
  title: string;
  synopsis: string;
  victimStory: string;
  interrogationQuotes: Record<string, string>;
  resolution: string;
  detectiveName: string;
}

export interface PuzzleBoard {
  id: string;
  seed: string;
  title: string;
  era: EraTheme;
  language: Language;
  size: number; // 4, 5, or 6
  suspectCount?: number;
  avatarStyle?: string;
  grid: {
    row: number;
    col: number;
    roomId: string;
    roomName: string;
    floorColor: string;
    bgPattern?: string;
    furniture?: Furniture;
    occupiable: boolean;
  }[][];
  rooms: Room[];
  doors?: Door[];
  furnitureList: Furniture[];
  suspects: Suspect[];
  victimId: string;
  murdererId: string;
  solution: Record<string, CellCoord>; // suspectId -> {row, col}
  clues: Clue[];
  narrative: Narrative;
  mutators: RuleMutator[];
  difficultyRating: number;
  createdAt: string;
}

export interface PlayerState {
  notes: Record<string, string[]>; // "row,col" -> suspectLetters
  placed: Record<string, string>; // "row,col" -> suspectLetter
  impossible: Record<string, boolean>; // "row,col" -> true
  history: Array<{
    notes: Record<string, string[]>;
    placed: Record<string, string>;
    impossible: Record<string, boolean>;
  }>;
  timeElapsed: number; // in seconds
  hintsUsed: number;
  mistakes: number;
  isSolved: boolean;
  selectedSuspectId: string | null;
  activeTool: 'select' | 'note' | 'impossible' | 'eraser';
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  score: number;
  timeSeconds: number;
  era: EraTheme;
  difficulty: string;
  date: string;
  avatar: string;
}

export interface UserStats {
  casesSolved: number;
  totalScore: number;
  streak: number;
  bestTime: number;
  rating: number; // Detective ELO/Rating
  rankTitle: string;
}
