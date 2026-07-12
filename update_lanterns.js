const fs = require('fs');
const content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

const newCode = `      // Colors based on type (warm, pale parchment tones with bright glowing centers)
      const themes = [
        { core: '#FFF5E1', mid: '#FFDCA8', edge: '#E5A965', glow: 'rgba(255, 190, 100, 0.65)', rib: 'rgba(120, 80, 50, 0.55)', shape: 0 },
        { core: '#FFF8E7', mid: '#FFDFB0', edge: '#E8B172', glow: 'rgba(255, 170, 70, 0.65)', rib: 'rgba(100, 60, 40, 0.55)', shape: 1 },
        { core: '#FFFAF0', mid: '#FFE4B8', edge: '#EBB57A', glow: 'rgba(255, 160, 60, 0.65)', rib: 'rgba(110, 70, 40, 0.55)', shape: 2 },
        { core: '#FFF3DB', mid: '#FFD799', edge: '#E0A05A', glow: 'rgba(255, 180, 80, 0.65)', rib: 'rgba(130, 90, 60, 0.55)', shape: 3 },
      ];
      const theme = themes[type];

      oCtx.save();

      // 1. Draw Glow
      const glowGrad = oCtx.createRadialGradient(centerX, centerY, height * 0.1, centerX, centerY, height * 0.8 + padding * 0.5);
      glowGrad.addColorStop(0, theme.glow);
      glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
      oCtx.fillStyle = glowGrad;
      oCtx.fillRect(0, 0, offscreen.width, offscreen.height);

      // 2. Draw Lantern Body (Organic varying shapes)
      const topW = theme.shape === 1 ? width * 0.85 : (theme.shape === 2 ? width * 0.55 : width * 0.65);
      const botW = theme.shape === 1 ? width * 0.55 : (theme.shape === 3 ? width * 0.85 : width * 0.65);
      const midW = width;
      const halfH = height / 2;
      const midY1 = theme.shape === 2 ? centerY - height * 0.15 : centerY - height * 0.3;
      const midY2 = theme.shape === 3 ? centerY + height * 0.15 : centerY + height * 0.3;

      oCtx.beginPath();
      oCtx.moveTo(centerX - topW / 2, centerY - halfH);
      oCtx.lineTo(centerX + topW / 2, centerY - halfH);
      // Right side panels
      oCtx.lineTo(centerX + midW / 2, midY1);
      oCtx.lineTo(centerX + midW / 2, midY2);
      oCtx.lineTo(centerX + botW / 2, centerY + halfH);
      // Bottom
      oCtx.lineTo(centerX - botW / 2, centerY + halfH);
      // Left side panels
      oCtx.lineTo(centerX - midW / 2, midY2);
      oCtx.lineTo(centerX - midW / 2, midY1);
      oCtx.closePath();

      // Paper gradient - illuminated strongly from the center
      const bodyGrad = oCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, width * 0.7);
      bodyGrad.addColorStop(0, theme.core);
      bodyGrad.addColorStop(0.5, theme.mid);
      bodyGrad.addColorStop(1, theme.edge);
      oCtx.fillStyle = bodyGrad;
      oCtx.fill();

      // Add subtle paper texture
      oCtx.save();
      oCtx.clip();
      oCtx.globalAlpha = 0.04;
      for (let i = 0; i < 60; i++) {
        oCtx.beginPath();
        const y = centerY - halfH + Math.random() * height;
        oCtx.moveTo(centerX - width, y);
        oCtx.lineTo(centerX + width, y + (Math.random() - 0.5) * 10);
        oCtx.strokeStyle = '#000';
        oCtx.stroke();
      }
      oCtx.globalAlpha = 0.08;
      for (let i = 0; i < 60; i++) {
        oCtx.beginPath();
        const x = centerX - width / 2 + Math.random() * width;
        oCtx.moveTo(x, centerY - halfH);
        oCtx.lineTo(x + (Math.random() - 0.5) * 10, centerY + halfH);
        oCtx.strokeStyle = '#FFF';
        oCtx.stroke();
      }
      oCtx.restore();

      // Inner shadow for depth
      oCtx.lineWidth = 2;
      oCtx.strokeStyle = 'rgba(100, 50, 20, 0.3)';
      oCtx.stroke();

      // 3. Draw Ribs / Folds (Organic Facets)
      oCtx.strokeStyle = theme.rib;
      oCtx.lineWidth = 1.2;
      
      // Horizontal folds
      const ribCount = theme.shape === 0 ? 5 : (theme.shape === 1 ? 4 : 6);
      for (let i = 1; i < ribCount; i++) {
        const t = i / ribCount;
        const ry = centerY - halfH + height * t;
        // Interpolate width at this height roughly
        let rw = midW;
        if (ry < midY1) {
          const lerpT = (ry - (centerY - halfH)) / (midY1 - (centerY - halfH));
          rw = topW + (midW - topW) * lerpT;
        } else if (ry > midY2) {
          const lerpT = (ry - midY2) / ((centerY + halfH) - midY2);
          rw = midW + (botW - midW) * lerpT;
        }
        
        oCtx.beginPath();
        oCtx.moveTo(centerX - rw / 2, ry);
        // Slight curve to horizontal ribs
        oCtx.quadraticCurveTo(centerX, ry + 3, centerX + rw / 2, ry);
        oCtx.stroke();
      }

      // Vertical corner panels (giving 3D structure)
      const innerTopW = topW * 0.4;
      const innerMidW = midW * 0.4;
      const innerBotW = botW * 0.4;

      oCtx.beginPath();
      oCtx.moveTo(centerX - innerTopW / 2, centerY - halfH);
      oCtx.lineTo(centerX - innerMidW / 2, midY1);
      oCtx.lineTo(centerX - innerMidW / 2, midY2);
      oCtx.lineTo(centerX - innerBotW / 2, centerY + halfH);
      oCtx.stroke();

      oCtx.beginPath();
      oCtx.moveTo(centerX + innerTopW / 2, centerY - halfH);
      oCtx.lineTo(centerX + innerMidW / 2, midY1);
      oCtx.lineTo(centerX + innerMidW / 2, midY2);
      oCtx.lineTo(centerX + innerBotW / 2, centerY + halfH);
      oCtx.stroke();

      // Top and bottom wire rims (dark wood/metal)
      oCtx.fillStyle = '#3A2E24';
      oCtx.fillRect(centerX - topW/2, centerY - halfH - 2, topW, 5);
      oCtx.fillRect(centerX - botW/2, centerY + halfH - 2, botW, 4);
      
      // Highlight on rim
      oCtx.fillStyle = 'rgba(255,255,255,0.15)';
      oCtx.fillRect(centerX - topW/2, centerY - halfH - 2, topW, 1);
            
      // Top hook ring
      oCtx.beginPath();
      oCtx.arc(centerX, centerY - halfH - 5, 4, 0, Math.PI * 2);`;

const targetStart = "      // Colors based on type (warm, pale parchment tones with bright glowing centers)";
const targetEnd = "oCtx.arc(centerX, centerY - halfH - 4, 3, 0, Math.PI * 2);";

const startIndex = content.indexOf(targetStart);
const endIndex = content.indexOf(targetEnd) + targetEnd.length;

if (startIndex !== -1 && endIndex !== -1) {
  const updatedContent = content.slice(0, startIndex) + newCode + content.slice(endIndex);
  fs.writeFileSync('src/components/RealLanterns.tsx', updatedContent, 'utf-8');
  console.log("Updated successfully");
} else {
  console.log("Could not find targets", startIndex, endIndex);
}
