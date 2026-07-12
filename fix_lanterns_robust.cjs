const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

// 1. Add id to interface
content = content.replace(/interface Lantern \{/, 'interface Lantern {\n  id: number;');

// 2. Modify generateLanterns
const genRegex = /const generateLanterns = \([\s\S]*?generateLanterns\(width, height\);/m;
const newGen = `const generateLanterns = () => {
      lanterns = [];
      const numLanterns = 85;
      for (let i = 0; i < numLanterns; i++) {
        const zDepth = 0.3 + Math.random() * 1.5;
        const w = baseW * zDepth;
        const h = baseH * zDepth;
        lanterns.push({
          id: i,
          nx: Math.random(),
          ny: Math.pow(Math.random(), 1.5), 
          width: w,
          height: h,
          type: Math.floor(Math.random() * lanternTypes),
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.001 + Math.random() * 0.002,
          swayAmount: 1 + Math.random() * 4 * zDepth,
          cordFraction: Math.random(),
          zDepth,
        });
      }
      lanterns.sort((a, b) => a.zDepth - b.zDepth);
    };
    generateLanterns();`;
content = content.replace(genRegex, newGen);

// 3. Modify animate loop
const animRegex = /for \(let i = 0; i < lanterns\.length; i\+\+\) \{[\s\S]*?const l = lanterns\[i\];/m;
const newAnim = `for (let i = 0; i < lanterns.length; i++) {
        const l = lanterns[i];
        const isMobileView = window.innerWidth < 768;
        if (isMobileView && l.id >= 40) continue;`;
content = content.replace(animRegex, newAnim);

// 4. Modify actualCordLength in animate
const cordRegex = /const isMobileView = width < 768;\s+const maxCordFraction = isMobileView \? 0\.25 : 0\.45;[ \t]*\/\/[^\n]*\s+const actualCordLength = 50 \+ \(height \* maxCordFraction\) \* l\.cordFraction \* l\.zDepth;/m;
const newCord = `const maxCordFraction = isMobileView ? 0.25 : 0.45;
        // Base cord length on the viewport height, not the potentially tall section height
        const actualCordLength = 50 + (window.innerHeight * maxCordFraction) * l.cordFraction * l.zDepth;`;
content = content.replace(cordRegex, newCord);

// 5. Remove generation from resize observers
content = content.replace(/const newMobile = width < 768;\s+if \(oldMobile !== newMobile\) \{\s+generateLanterns\(width, height\);\s+\}/g, '');
content = content.replace(/const oldMobile = width < 768;/g, '');

fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
console.log("Updated robustly!");
