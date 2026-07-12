const fs = require('fs');
const content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const targetStr = "// Top and bottom wire rims";

const bulbCode = `
      // Inner glowing core (bulb/candle)
      oCtx.save();
      oCtx.globalAlpha = 0.8;
      const coreGrad = oCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, width * 0.25);
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.3, theme.core);
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      oCtx.fillStyle = coreGrad;
      oCtx.beginPath();
      // Draw an ellipse for the bulb light
      oCtx.ellipse(centerX, centerY, width * 0.25, height * 0.35, 0, 0, Math.PI * 2);
      oCtx.fill();
      oCtx.restore();

      `;

const parts = content.split(targetStr);
if (parts.length === 2) {
  fs.writeFileSync('src/components/RealLanterns.tsx', parts[0] + bulbCode + targetStr + parts[1], 'utf-8');
  console.log("Added bulb successfully");
} else {
  console.log("Could not find target");
}
