const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /\/\/ --- Generate Lantern Instances ---\s+const lanterns: Lantern\[\] = \[\];\s+const numLanterns = window\.innerWidth < 768 \? 40 : 85; \/\/ Increase density for more ambiance\s+for \(let i = 0; i < numLanterns; i\+\+\) \{[\s\S]*?\}\s+\/\/ Sort by zDepth so foreground draws last\s+lanterns\.sort\(\(a, b\) => a\.zDepth - b\.zDepth\);/m;

const newCode = `// --- Generate Lantern Instances ---
    let lanterns: Lantern[] = [];
    
    const generateLanterns = (currentWidth: number, currentHeight: number) => {
      lanterns = [];
      const numLanterns = currentWidth < 768 ? 40 : 85; // Increase density for more ambiance
      for (let i = 0; i < numLanterns; i++) {
        // Z-depth from 0.3 (very far) to 1.8 (very close/large)
        const zDepth = 0.3 + Math.random() * 1.5;
        
        const w = baseW * zDepth;
        const h = baseH * zDepth;
        
        lanterns.push({
          nx: Math.random(),
          // Bias ny towards 0 so they cluster at the top
          ny: Math.pow(Math.random(), 1.5), 
          width: w,
          height: h,
          type: Math.floor(Math.random() * lanternTypes),
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.001 + Math.random() * 0.002, // Slower sway
          swayAmount: 1 + Math.random() * 4 * zDepth,
          cordLength: 50 + Math.random() * (currentHeight * 0.45) * zDepth,
          zDepth,
        });
      }
      // Sort by zDepth so foreground draws last
      lanterns.sort((a, b) => a.zDepth - b.zDepth);
    };
    
    generateLanterns(width, height);`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated Generate Lantern Instances successfully");
} else {
  console.log("Regex not matched");
}
