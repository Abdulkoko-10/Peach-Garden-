const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /observer\.disconnect\(\);\s+window\.removeEventListener\('resize', handleResize\);/m;

const newCode = `observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated unmount successfully");
} else {
  console.log("Regex not matched");
}
