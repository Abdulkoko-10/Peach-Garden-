const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /cordLength: 50 \+ Math\.random\(\) \* \(currentHeight \* 0\.45\) \* zDepth,/m;

const newCode = `cordFraction: Math.random(),`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated generateLanterns successfully");
} else {
  console.log("Regex not matched");
}
