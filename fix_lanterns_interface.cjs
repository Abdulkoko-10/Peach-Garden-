const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /interface Lantern \{[\s\S]*?cordLength: number;\s+zDepth: number;\s*\}/m;

const newCode = `interface Lantern {
  nx: number;
  ny: number;
  width: number;
  height: number;
  type: number;
  swayOffset: number;
  swaySpeed: number;
  swayAmount: number;
  cordFraction: number;
  zDepth: number;
}`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated Lantern interface successfully");
} else {
  console.log("Regex not matched");
}
