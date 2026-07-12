const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /const maxCordFraction = isMobileView \? 0\.02 : 0\.45;/g;

if (regex.test(content)) {
  content = content.replace(regex, 'const maxCordFraction = isMobileView ? 0.04 : 0.45;');
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated cords successfully");
} else {
  console.log("Regex not matched");
}
