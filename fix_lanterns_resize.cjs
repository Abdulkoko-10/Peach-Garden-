const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /width = canvas\.offsetWidth \|\| window\.innerWidth;\s+height = canvas\.offsetHeight \|\| window\.innerHeight;\s+canvas\.width = width \* dpr;\s+canvas\.height = height \* dpr;\s+ctx\.scale\(dpr, dpr\);\s+\/\/ Recreate ambient gradient/m;

const newCode = `const oldMobile = width < 768;
        width = canvas.offsetWidth || window.innerWidth;
        height = canvas.offsetHeight || window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        
        const newMobile = width < 768;
        if (oldMobile !== newMobile) {
          generateLanterns(width, height);
        }
        
        // Recreate ambient gradient`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated handleResize successfully");
} else {
  console.log("Regex not matched");
}
