const fs = require('fs');

let content = fs.readFileSync('src/data/puzzleGenerator.ts', 'utf8');

const oldLogic = `    // Try placing each selected furniture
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
          if (nr < gridSize && nc < gridSize) {
            gridCells[nr][nc].furniture = furnObj;
            if (!furnDef.occupiable) {
              gridCells[nr][nc].occupiable = false; // NON-OCCUPIABLE FURNITURE BLOCKS SUSPECT
            }
          }
        }
      }
    });`;

const newLogic = `    // Try placing each selected furniture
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
        id: \`furniture-\${furnIdCounter++}\`,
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
    });`;

content = content.replace(oldLogic, newLogic);
fs.writeFileSync('src/data/puzzleGenerator.ts', content);
console.log('done rotation generator');
