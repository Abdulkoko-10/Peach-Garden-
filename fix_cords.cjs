const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /const anchorY = -10; \/\/ Hang from slightly above screen\s+const maxCordFraction = isMobileView \? 0\.25 : 0\.45;\s+\/\/ Base cord length on the viewport height, not the potentially tall section height\s+const actualCordLength = 50 \+ \(window\.innerHeight \* maxCordFraction\) \* l\.cordFraction \* l\.zDepth;/m;

const newCode = `const anchorY = -10; // Hang from slightly above screen
        // On mobile, keep cords very short so lanterns cluster at the top
        const baseCordLength = isMobileView ? 20 : 50;
        const maxCordFraction = isMobileView ? 0.02 : 0.45; 
        const actualCordLength = baseCordLength + (window.innerHeight * maxCordFraction) * l.cordFraction * l.zDepth;`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated cords successfully");
} else {
  console.log("Regex not matched");
}
