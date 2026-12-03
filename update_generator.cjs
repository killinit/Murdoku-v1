const fs = require('fs');

let content = fs.readFileSync('src/data/puzzleGenerator.ts', 'utf8');

const newRooms = `type RoomCategory = 'bedroom' | 'living' | 'kitchen' | 'dining' | 'bathroom' | 'hallway' | 'office' | 'general' | 'outdoor';

// Room Theme presets
const NORMAL_ROOMS: Array<{ name: string; color: string; bgPattern: string; category: RoomCategory }> = [
  { name: 'Kitchen', color: 'bg-emerald-900/20 border-emerald-800/40 text-emerald-700 dark:text-emerald-300', bgPattern: 'tile', category: 'kitchen' },
  { name: 'Living Room', color: 'bg-amber-900/20 border-amber-800/40 text-amber-700 dark:text-amber-300', bgPattern: 'wood', category: 'living' },
  { name: 'Dining Room', color: 'bg-orange-900/20 border-orange-800/40 text-orange-700 dark:text-orange-300', bgPattern: 'wood', category: 'dining' },
  { name: 'Bedroom', color: 'bg-purple-900/20 border-purple-800/40 text-purple-700 dark:text-purple-300', bgPattern: 'carpet', category: 'bedroom' },
  { name: 'Bathroom', color: 'bg-cyan-950/30 border-cyan-800/40 text-cyan-300', bgPattern: 'tile', category: 'bathroom' },
  { name: 'Hallway', color: 'bg-stone-800/30 border-stone-700/50 text-stone-300', bgPattern: 'stone', category: 'hallway' },
  { name: 'Office', color: 'bg-indigo-900/20 border-indigo-800/40 text-indigo-700 dark:text-indigo-300', bgPattern: 'wood', category: 'office' }
];`;

content = content.replace(/type RoomCategory[\s\S]*?\];/m, newRooms);

fs.writeFileSync('src/data/puzzleGenerator.ts', content);
console.log('done');
