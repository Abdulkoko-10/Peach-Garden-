const fs = require('fs');
let content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const regex = /const observer = new IntersectionObserver\([\s\S]*?observer\.observe\(canvas\);/m;

const newCode = `const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          animate(performance.now());
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);
    
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          const oldMobile = width < 768;
          width = entry.contentRect.width;
          height = entry.contentRect.height;
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.scale(dpr, dpr);
          
          const newMobile = width < 768;
          if (oldMobile !== newMobile) {
            generateLanterns(width, height);
          }
          
          ambientGrad = ctx.createLinearGradient(0, 0, 0, height);
          ambientGrad.addColorStop(0, 'rgba(240, 160, 80, 0.25)');
          ambientGrad.addColorStop(1, 'rgba(240, 160, 80, 0.02)');
        }
      }
    });
    resizeObserver.observe(canvas);`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/RealLanterns.tsx', content, 'utf-8');
  console.log("Updated observer successfully");
} else {
  console.log("Regex not matched");
}
