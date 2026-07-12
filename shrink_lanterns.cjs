const fs = require('fs');
const content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const updatedContent = content
  .replace("const baseW = 60;", "const baseW = 40;")
  .replace("const baseH = 85;", "const baseH = 55;");

fs.writeFileSync('src/components/RealLanterns.tsx', updatedContent, 'utf-8');
console.log("Shrunk lanterns");
