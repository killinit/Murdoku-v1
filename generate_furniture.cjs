const fs = require('fs');

const svgBase = `<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="52" height="52" rx="4" fill="#a1a1aa" stroke="#1a1a1a" stroke-width="4"/></svg>`;

const data = `import { FurnitureType } from '../types';

export interface MultiTileFurnitureDef {
  id: string;
  name: string;
  icon: string;
  type: FurnitureType;
  rowSpan: number;
  colSpan: number;
  category: 'bedroom' | 'living' | 'kitchen' | 'dining' | 'bathroom' | 'hallway' | 'office' | 'general' | 'outdoor';
  occupiable: boolean;
  svgIcon?: string;
}

export const FURNITURE_COLLECTION: MultiTileFurnitureDef[] = [
  // BEDROOM
  { id: 'bed_single', name: 'Single Bed', icon: '🛏️', type: 'bed', rowSpan: 2, colSpan: 1, category: 'bedroom', occupiable: true },
  { id: 'bed_double', name: 'Double Bed', icon: '🛏️', type: 'bed', rowSpan: 2, colSpan: 2, category: 'bedroom', occupiable: true },
  { id: 'armchair_bedroom', name: 'Armchair', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'bedroom', occupiable: true },
  { id: 'wardrobe', name: 'Wardrobe', icon: '🚪', type: 'wardrobe', rowSpan: 1, colSpan: 2, category: 'bedroom', occupiable: false },
  { id: 'dresser', name: 'Dresser', icon: '🗄️', type: 'counter', rowSpan: 1, colSpan: 2, category: 'bedroom', occupiable: false },
  { id: 'nightstand', name: 'Nightstand', icon: '🗃️', type: 'table', rowSpan: 1, colSpan: 1, category: 'bedroom', occupiable: false },
  { id: 'vanity', name: 'Vanity', icon: '🪞', type: 'desk', rowSpan: 1, colSpan: 2, category: 'bedroom', occupiable: false },
  { id: 'floor_lamp', name: 'Floor Lamp', icon: '💡', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'bedroom', occupiable: false },

  // LIVING ROOM
  { id: 'sofa', name: 'Couch', icon: '🛋️', type: 'sofa', rowSpan: 1, colSpan: 3, category: 'living', occupiable: true },
  { id: 'armchair_living', name: 'Armchair', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'living', occupiable: true },
  { id: 'pouf', name: 'Pouf', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'living', occupiable: true },
  { id: 'tv_stand', name: 'TV Stand', icon: '📺', type: 'counter', rowSpan: 1, colSpan: 2, category: 'living', occupiable: false },
  { id: 'tv', name: 'TV', icon: '📺', type: 'electronics', rowSpan: 1, colSpan: 1, category: 'living', occupiable: false },
  { id: 'coffee_table', name: 'Coffee Table', icon: '☕', type: 'table', rowSpan: 1, colSpan: 2, category: 'living', occupiable: false },
  { id: 'bookshelf_living', name: 'Bookshelf', icon: '📚', type: 'bookshelf', rowSpan: 1, colSpan: 2, category: 'living', occupiable: false },
  { id: 'rug_living', name: 'Rug', icon: '🪡', type: 'rug', rowSpan: 2, colSpan: 2, category: 'living', occupiable: false },
  { id: 'potted_plant', name: 'Potted Plant', icon: '🪴', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'living', occupiable: false },

  // KITCHEN
  { id: 'bar_stool', name: 'Bar Stool', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'kitchen', occupiable: true },
  { id: 'fridge', name: 'Fridge', icon: '🧊', type: 'appliance', rowSpan: 1, colSpan: 1, category: 'kitchen', occupiable: false },
  { id: 'stove', name: 'Stove', icon: '🍳', type: 'appliance', rowSpan: 1, colSpan: 1, category: 'kitchen', occupiable: false },
  { id: 'sink', name: 'Sink', icon: '🚰', type: 'appliance', rowSpan: 1, colSpan: 1, category: 'kitchen', occupiable: false },
  { id: 'kitchen_cabinets', name: 'Kitchen Cabinets', icon: '🗄️', type: 'counter', rowSpan: 1, colSpan: 2, category: 'kitchen', occupiable: false },
  { id: 'countertop', name: 'Countertop', icon: '🔪', type: 'counter', rowSpan: 1, colSpan: 2, category: 'kitchen', occupiable: false },
  { id: 'dishwasher', name: 'Dishwasher', icon: '🍽️', type: 'appliance', rowSpan: 1, colSpan: 1, category: 'kitchen', occupiable: false },

  // DINING ROOM
  { id: 'dining_chair', name: 'Dining Chair', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'dining', occupiable: true },
  { id: 'dining_table', name: 'Large Dining Table', icon: '🪵', type: 'table', rowSpan: 2, colSpan: 2, category: 'dining', occupiable: false },
  { id: 'sideboard', name: 'Sideboard', icon: '🗄️', type: 'counter', rowSpan: 1, colSpan: 2, category: 'dining', occupiable: false },
  { id: 'display_cabinet', name: 'Display Cabinet', icon: '🪟', type: 'wardrobe', rowSpan: 1, colSpan: 2, category: 'dining', occupiable: false },

  // BATHROOM
  { id: 'toilet', name: 'Toilet', icon: '🚽', type: 'toilet', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: true },
  { id: 'bathtub', name: 'Bathtub', icon: '🛁', type: 'bath', rowSpan: 2, colSpan: 1, category: 'bathroom', occupiable: true },
  { id: 'shower', name: 'Shower Cabin', icon: '🚿', type: 'shower', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: true },
  { id: 'washbasin', name: 'Sink', icon: '🚰', type: 'sink', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: false },
  { id: 'washing_machine', name: 'Washing Machine', icon: '🧺', type: 'appliance', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: false },
  { id: 'laundry_basket', name: 'Laundry Basket', icon: '🧺', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: false },
  { id: 'bathroom_cabinet', name: 'Bathroom Cabinet', icon: '🗄️', type: 'counter', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: false },
  { id: 'wall_mirror', name: 'Wall Mirror', icon: '🪞', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'bathroom', occupiable: false },

  // HALLWAY
  { id: 'shoe_bench', name: 'Shoe Bench', icon: '🪑', type: 'bench', rowSpan: 1, colSpan: 2, category: 'hallway', occupiable: true },
  { id: 'shoe_cabinet', name: 'Shoe Cabinet', icon: '🗄️', type: 'counter', rowSpan: 1, colSpan: 2, category: 'hallway', occupiable: false },
  { id: 'coat_hanger', name: 'Coat Hanger', icon: '🧥', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'hallway', occupiable: false },
  { id: 'umbrella_stand', name: 'Umbrella Stand', icon: '🌂', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'hallway', occupiable: false },
  { id: 'doormat', name: 'Doormat', icon: '🟫', type: 'rug', rowSpan: 1, colSpan: 1, category: 'hallway', occupiable: false },

  // OFFICE
  { id: 'office_chair', name: 'Office Chair', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'office', occupiable: true },
  { id: 'reading_armchair', name: 'Reading Armchair', icon: '🪑', type: 'chair', rowSpan: 1, colSpan: 1, category: 'office', occupiable: true },
  { id: 'desk', name: 'Desk', icon: '💻', type: 'table', rowSpan: 1, colSpan: 2, category: 'office', occupiable: false },
  { id: 'binder_bookshelf', name: 'Binder Bookshelf', icon: '📚', type: 'bookshelf', rowSpan: 1, colSpan: 2, category: 'office', occupiable: false },
  { id: 'desk_lamp', name: 'Desk Lamp', icon: '💡', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'office', occupiable: false },
  { id: 'corkboard', name: 'Corkboard', icon: '📌', type: 'decoration', rowSpan: 1, colSpan: 1, category: 'office', occupiable: false },
];
`;

fs.writeFileSync('src/data/furnitureCollection.ts', data);
console.log('done furniture');
