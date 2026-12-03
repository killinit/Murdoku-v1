const fs = require('fs');

let content = fs.readFileSync('src/data/puzzleGenerator.ts', 'utf8');

const oldLogic = `  rooms.forEach((rm, idx) => {
    if (rm.cells.length === 0) return;

    // @ts-ignore
    const roomCat = rm.category || 'general';
    const possibleFurn = FURNITURE_COLLECTION.filter(f => f.category === roomCat || f.category === 'general');
    let furnDef = possibleFurn.length > 0 ? possibleFurn[Math.floor(Math.random() * possibleFurn.length)] : FURNITURE_COLLECTION[0];
    
    // Find valid origin cells that fit the furniture within the same room
    let validOrigins = rm.cells.filter(cell => {
      for (let dr = 0; dr < (furnDef.rowSpan || 1); dr++) {
        for (let dc = 0; dc < (furnDef.colSpan || 1); dc++) {
          const nr = cell.row + dr;
          const nc = cell.col + dc;
          if (nr >= gridSize || nc >= gridSize) return false;
          if (gridCells[nr][nc].roomId !== rm.id) return false;
          if (gridCells[nr][nc].furniture) return false;
        }
      }
      return true;
    });

    if (validOrigins.length === 0) {
      // Fallback: try to find any 1x1 furniture for this category
      const fallbackFurns = possibleFurn.filter(f => (f.rowSpan || 1) === 1 && (f.colSpan || 1) === 1);
      furnDef = fallbackFurns.length > 0 ? fallbackFurns[Math.floor(Math.random() * fallbackFurns.length)] : (FURNITURE_COLLECTION.find(f => (f.rowSpan || 1) === 1 && (f.colSpan || 1) === 1) || FURNITURE_COLLECTION[2]);
      validOrigins = rm.cells.filter(c => !gridCells[c.row][c.col].furniture);
    }

    if (validOrigins.length === 0) return; // No space at all

    const originCell = validOrigins[Math.floor(validOrigins.length / 2)];

    const furnObj: Furniture = {
      id: \`furniture-\${furnIdCounter++}\`,
      name: translateFurniture(furnDef.name, language),
      icon: furnDef.icon,
      occupiable: furnDef.occupiable, // True for chair/bed/sofa; False for wardrobe/table/counter/fireplace
      row: originCell.row,
      col: originCell.col,
      rowSpan: furnDef.rowSpan || 1,
      colSpan: furnDef.colSpan || 1,
      svgIcon: furnDef.svgIcon,
      type: furnDef.type
    };

    rm.furniture.push(furnObj);
    furnitureList.push(furnObj);

    // Apply furniture and update cell occupiable flag across all spanned cells
    for (let dr = 0; dr < furnObj.rowSpan; dr++) {
      for (let dc = 0; dc < furnObj.colSpan; dc++) {
        const nr = originCell.row + dr;
        const nc = originCell.col + dc;
        gridCells[nr][nc].furniture = furnObj;
        gridCells[nr][nc].occupiable = furnObj.occupiable;
      }
    }
  });`;

const newLogic = `  rooms.forEach((rm, idx) => {
    if (rm.cells.length === 0) return;

    // @ts-ignore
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
      let validOrigins = rm.cells.filter(cell => {
        for (let dr = 0; dr < (furnDef.rowSpan || 1); dr++) {
          for (let dc = 0; dc < (furnDef.colSpan || 1); dc++) {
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
        id: \`furniture-\${furnIdCounter++}\`,
        name: translateFurniture(furnDef.name, language),
        icon: furnDef.icon,
        occupiable: furnDef.occupiable, // True for chair/bed/sofa; False for wardrobe/table/counter/fireplace
        row: originCell.row,
        col: originCell.col,
        rowSpan: furnDef.rowSpan || 1,
        colSpan: furnDef.colSpan || 1,
        svgIcon: furnDef.svgIcon,
        type: furnDef.type
      };

      rm.furniture.push(furnObj);
      furnitureList.push(furnObj);

      for (let dr = 0; dr < furnObj.rowSpan; dr++) {
        for (let dc = 0; dc < furnObj.colSpan; dc++) {
          const nr = originCell.row + dr;
          const nc = originCell.col + dc;
          gridCells[nr][nc].furniture = furnObj;
          gridCells[nr][nc].occupiable = furnObj.occupiable;
        }
      }
    });
  });`;

content = content.replace(oldLogic, newLogic);
fs.writeFileSync('src/data/puzzleGenerator.ts', content);
console.log('done fixing generator');
