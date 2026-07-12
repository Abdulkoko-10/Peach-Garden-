const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /const anchorY = -10; \/\/ Hang from slightly above screen\s+const lanternY = anchorY \+ l\.cordLength;/m;

const newCode = `const anchorY = -10; // Hang from slightly above screen
        const isMobileView = width < 768;
        const maxCordFraction = isMobileView ? 0.25 : 0.45; // mobile lanterns hang less
        const actualCordLength = 50 + (height * maxCordFraction) * l.cordFraction * l.zDepth;
        const lanternY = anchorY + actualCordLength;`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated animate successfully");
} else {
  console.log("Regex not matched");
}
