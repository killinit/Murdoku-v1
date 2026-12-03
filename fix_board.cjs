const fs = require('fs');

let content = fs.readFileSync('src/components/MurdokuBoard.tsx', 'utf8');

const oldRender = `                return (
                  <div
                    key={f.id || \`furn-\${f.row}-\${f.col}\`}
                    style={{
                      position: 'absolute',
                      left: \`\${leftPct}%\`,
                      top: \`\${topPct}%\`,
                      width: \`\${widthPct}%\`,
                      height: \`\${heightPct}%\`
                    }}
                    className="flex items-center justify-center p-1 opacity-95 filter drop-shadow-md"
                  >
                    {f.svgIcon ? (
                      <div
                        className="w-full h-full max-w-[95%] max-h-[95%] flex items-center justify-center filter drop-shadow-lg"
                        dangerouslySetInnerHTML={{ __html: f.svgIcon }}
                      />
                    ) : (
                      <span className="text-xl sm:text-3xl drop-shadow-md">{f.icon}</span>
                    )}
                  </div>
                );`;

const newRender = `                // Calculate text size based on span area so it grows
                const isMultiTile = (rowSpan * colSpan) > 1;
                const is2x2 = rowSpan === 2 && colSpan === 2;
                let textClass = "text-4xl sm:text-5xl"; // base for 1x1
                if (is2x2) textClass = "text-6xl sm:text-[5rem]";
                else if (isMultiTile) textClass = "text-5xl sm:text-6xl";

                return (
                  <div
                    key={f.id || \`furn-\${f.row}-\${f.col}\`}
                    style={{
                      position: 'absolute',
                      left: \`\${leftPct}%\`,
                      top: \`\${topPct}%\`,
                      width: \`\${widthPct}%\`,
                      height: \`\${heightPct}%\`
                    }}
                    className="flex items-center justify-center p-1 opacity-95 filter drop-shadow-md overflow-hidden"
                  >
                    <div style={{ transform: \`rotate(\${f.rotation || 0}deg)\`, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                      {f.svgIcon ? (
                        <div
                          className="w-full h-full max-w-[95%] max-h-[95%] flex items-center justify-center filter drop-shadow-lg"
                          dangerouslySetInnerHTML={{ __html: f.svgIcon }}
                        />
                      ) : (
                        <span className={\`\${textClass} drop-shadow-md transition-all duration-200\`}>{f.icon}</span>
                      )}
                    </div>
                  </div>
                );`;

content = content.replace(oldRender, newRender);
fs.writeFileSync('src/components/MurdokuBoard.tsx', content);
console.log('done board');
