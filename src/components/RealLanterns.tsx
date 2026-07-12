import { useLayoutEffect, useRef } from 'react';

interface Lantern {
  id: number;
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
}

export default function RealLanterns() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false }); 
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    
    const observer = new IntersectionObserver(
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
          
          width = entry.contentRect.width;
          height = entry.contentRect.height;
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.scale(dpr, dpr);
          
          
          
          ambientGrad = ctx.createLinearGradient(0, 0, 0, height);
          ambientGrad.addColorStop(0, 'rgba(240, 160, 80, 0.25)');
          ambientGrad.addColorStop(1, 'rgba(240, 160, 80, 0.02)');
        }
      }
    });
    resizeObserver.observe(canvas);
    
    const dpr = window.devicePixelRatio || 1;
    let width = canvas.offsetWidth || window.innerWidth;
    let height = canvas.offsetHeight || window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    
    // Create ambient gradient once
    let ambientGrad = ctx.createLinearGradient(0, 0, 0, height);
    ambientGrad.addColorStop(0, 'rgba(240, 160, 80, 0.25)');
    ambientGrad.addColorStop(1, 'rgba(240, 160, 80, 0.02)');

    // --- Performance Optimization: Pre-render Lantern Textures ---
    const lanternTypes = 4;
    const preRenderedLanterns: HTMLCanvasElement[] = [];

    const createLanternTexture = (type: number, width: number, height: number) => {
      const offscreen = document.createElement('canvas');
      const padding = 100;
      offscreen.width = width + padding * 2;
      offscreen.height = height + padding * 2;
      const oCtx = offscreen.getContext('2d');
      if (!oCtx) return offscreen;

      const centerX = offscreen.width / 2;
      const centerY = offscreen.height / 2;

      // Colors based on type (warm, pale parchment tones with bright glowing centers)
      const themes = [
        { core: '#FFFFFF', mid: '#FFEDB8', dark: '#E8C58A', rim: '#3A2E24', glow: 'rgba(255, 190, 100, 0.7)' },
        { core: '#FFFBF0', mid: '#FFE0A6', dark: '#E3BA78', rim: '#32261C', glow: 'rgba(255, 170, 70, 0.7)' },
        { core: '#FFFFFF', mid: '#FFE6B3', dark: '#E6C085', rim: '#423326', glow: 'rgba(255, 180, 80, 0.7)' },
        { core: '#FFF5E6', mid: '#FFD999', dark: '#DEB06B', rim: '#2B2117', glow: 'rgba(255, 160, 60, 0.7)' },
      ];
      const theme = themes[type];

      oCtx.save();

      // 1. Draw Glow (Large, soft, highly ambient)
      const maxGlowRadius = Math.min(offscreen.width, offscreen.height) / 2;
      const glowGrad = oCtx.createRadialGradient(centerX, centerY, height * 0.1, centerX, centerY, maxGlowRadius);
      glowGrad.addColorStop(0, theme.glow);
      glowGrad.addColorStop(0.4, theme.glow.replace('0.7', '0.25'));
      glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
      oCtx.fillStyle = glowGrad;
      oCtx.fillRect(0, 0, offscreen.width, offscreen.height);

      // We define 3 horizontal segments (top slope, middle vertical, bottom slope)
      // and 3 vertical facets (left, center, right)
      // This creates a beautiful 3D prismatic shape like the reference image.
      
      const topW = width * (0.6 + type * 0.05);
      const botW = width * (0.5 + type * 0.05);
      const midW = width;
      const halfH = height / 2;
      
      // Y coordinates for horizontal segments
      const y0 = centerY - halfH;
      const y1 = centerY - height * 0.25;
      const y2 = centerY + height * 0.25;
      const y3 = centerY + halfH;
      
      // Panel dividing lines (X coordinates)
      // Using perspective, center panel is widest
      const pTop = [centerX - topW/2, centerX - topW*0.2, centerX + topW*0.2, centerX + topW/2];
      const pMid = [centerX - midW/2, centerX - midW*0.25, centerX + midW*0.25, centerX + midW/2];
      const pBot = [centerX - botW/2, centerX - botW*0.2, centerX + botW*0.2, centerX + botW/2];

      const drawPanel = (xPointsTop, xPointsBot, yTop, yBot, gradient) => {
        oCtx.beginPath();
        oCtx.moveTo(xPointsTop[0], yTop);
        oCtx.lineTo(xPointsTop[1], yTop);
        oCtx.lineTo(xPointsBot[1], yBot);
        oCtx.lineTo(xPointsBot[0], yBot);
        oCtx.closePath();
        oCtx.fillStyle = gradient;
        oCtx.fill();
        oCtx.lineWidth = 1;
        oCtx.strokeStyle = 'rgba(120, 80, 50, 0.3)';
        oCtx.stroke();
      };

      // Create gradients for panels to simulate internal lighting (brightest in middle)
      const createGradients = (isCenter) => {
        const topGrad = oCtx.createLinearGradient(0, y0, 0, y1);
        topGrad.addColorStop(0, isCenter ? theme.mid : theme.dark);
        topGrad.addColorStop(1, isCenter ? theme.core : theme.mid);
        
        const midGrad = oCtx.createLinearGradient(0, y1, 0, y2);
        midGrad.addColorStop(0, isCenter ? theme.core : theme.mid);
        midGrad.addColorStop(0.5, isCenter ? '#FFFFFF' : theme.core);
        midGrad.addColorStop(1, isCenter ? theme.core : theme.mid);
        
        const botGrad = oCtx.createLinearGradient(0, y2, 0, y3);
        botGrad.addColorStop(0, isCenter ? theme.core : theme.mid);
        botGrad.addColorStop(1, isCenter ? theme.mid : theme.dark);
        
        return { topGrad, midGrad, botGrad };
      };

      const leftGrads = createGradients(false);
      const centerGrads = createGradients(true);
      const rightGrads = createGradients(false);

      // Left panels
      drawPanel([pTop[0], pTop[1]], [pMid[0], pMid[1]], y0, y1, leftGrads.topGrad);
      drawPanel([pMid[0], pMid[1]], [pMid[0], pMid[1]], y1, y2, leftGrads.midGrad);
      drawPanel([pMid[0], pMid[1]], [pBot[0], pBot[1]], y2, y3, leftGrads.botGrad);

      // Right panels
      drawPanel([pTop[2], pTop[3]], [pMid[2], pMid[3]], y0, y1, rightGrads.topGrad);
      drawPanel([pMid[2], pMid[3]], [pMid[2], pMid[3]], y1, y2, rightGrads.midGrad);
      drawPanel([pMid[2], pMid[3]], [pBot[2], pBot[3]], y2, y3, rightGrads.botGrad);
      
      // Center panels (drawn last to overlay perfectly)
      drawPanel([pTop[1], pTop[2]], [pMid[1], pMid[2]], y0, y1, centerGrads.topGrad);
      drawPanel([pMid[1], pMid[2]], [pMid[1], pMid[2]], y1, y2, centerGrads.midGrad);
      drawPanel([pMid[1], pMid[2]], [pBot[1], pBot[2]], y2, y3, centerGrads.botGrad);

      // Add subtle paper texture (crinkles) inside the lantern boundary
      oCtx.save();
      oCtx.beginPath();
      oCtx.moveTo(pTop[0], y0); oCtx.lineTo(pTop[3], y0);
      oCtx.lineTo(pMid[3], y1); oCtx.lineTo(pMid[3], y2);
      oCtx.lineTo(pBot[3], y3); oCtx.lineTo(pBot[0], y3);
      oCtx.lineTo(pMid[0], y2); oCtx.lineTo(pMid[0], y1);
      oCtx.closePath();
      oCtx.clip();
      
      oCtx.globalAlpha = 0.05;
      for (let i = 0; i < 40; i++) {
        oCtx.beginPath();
        const y = y0 + Math.random() * height;
        oCtx.moveTo(centerX - width, y);
        oCtx.lineTo(centerX + width, y + (Math.random() - 0.5) * 15);
        oCtx.strokeStyle = '#000';
        oCtx.stroke();
      }
      oCtx.globalAlpha = 0.1;
      for (let i = 0; i < 40; i++) {
        oCtx.beginPath();
        const x = centerX - width / 2 + Math.random() * width;
        oCtx.moveTo(x, y0);
        oCtx.lineTo(x + (Math.random() - 0.5) * 15, y3);
        oCtx.strokeStyle = '#FFF';
        oCtx.stroke();
      }
      oCtx.restore();

      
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

      // Top and bottom wire rims (dark wood/metal)
      oCtx.fillStyle = theme.rim;
      oCtx.fillRect(centerX - topW/2, y0 - 3, topW, 5);
      oCtx.fillRect(centerX - botW/2, y3 - 2, botW, 4);
      
      // Highlight on rim
      oCtx.fillStyle = 'rgba(255,255,255,0.2)';
      oCtx.fillRect(centerX - topW/2, y0 - 3, topW, 1);
            
      // Top hook ring
      oCtx.beginPath();
      oCtx.arc(centerX, y0 - 6, 4, 0, Math.PI * 2);
      oCtx.strokeStyle = '#2A2A28';
      oCtx.stroke();

      oCtx.restore();
      return offscreen;
    };

    // Generate base textures
    const baseW = 40;
    const baseH = 55; 
    for (let i = 0; i < lanternTypes; i++) {
      preRenderedLanterns[i] = createLanternTexture(i, baseW, baseH);
    }

    
    // Pre-render a generic soft shadow to avoid expensive native canvas shadows
    const shadowSize = 120;
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = shadowSize;
    shadowCanvas.height = shadowSize;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sGrad = sCtx.createRadialGradient(shadowSize/2, shadowSize/2, 0, shadowSize/2, shadowSize/2, shadowSize/2);
      sGrad.addColorStop(0, 'rgba(40, 20, 10, 0.4)');
      sGrad.addColorStop(0.5, 'rgba(40, 20, 10, 0.15)');
      sGrad.addColorStop(1, 'rgba(40, 20, 10, 0)');
      sCtx.fillStyle = sGrad;
      sCtx.fillRect(0, 0, shadowSize, shadowSize);
    }

// --- Generate Lantern Instances ---
    let lanterns: Lantern[] = [];
    
    const generateLanterns = () => {
      lanterns = [];
      const numLanterns = 85;
      for (let i = 0; i < numLanterns; i++) {
        const zDepth = 0.3 + Math.random() * 1.5;
        const w = baseW * zDepth;
        const h = baseH * zDepth;
        lanterns.push({
          id: i,
          nx: Math.random(),
          ny: Math.pow(Math.random(), 1.5), 
          width: w,
          height: h,
          type: Math.floor(Math.random() * lanternTypes),
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.001 + Math.random() * 0.002,
          swayAmount: 1 + Math.random() * 4 * zDepth,
          cordFraction: Math.random(),
          zDepth,
        });
      }
      lanterns.sort((a, b) => a.zDepth - b.zDepth);
    };
    generateLanterns();

    // Track scroll position for interactive glow
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    

    const animate = (time: number) => {
      if (!isVisible) return;
      
      // Use solid fill to completely clear screen and avoid transparency blending costs
      ctx.fillStyle = '#E9E5D9';
      ctx.fillRect(0, 0, width, height);
      
      // Ambient warm overlay mimicking the room lighting
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // --- Interactive Flickering Scroll Glow (Beneath Lanterns) ---
      // Calculates a scroll progress value (0 to 1 ideally, but could go higher)
      const maxScroll = Math.max(1000, document.body.scrollHeight - window.innerHeight);
      const scrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
      
      // The glow flickers using sine waves based on time, and intensifies with scroll
      const flicker = 0.8 + 0.2 * Math.sin(time * 0.005) + 0.1 * Math.sin(time * 0.012);
      const glowIntensity = (0.2 + 0.5 * scrollProgress) * flicker;
      const glowRadius = width * (0.6 + 0.4 * scrollProgress);
      const glowY = height * (1.1 - 0.3 * scrollProgress); // Moves up as you scroll

      ctx.save();
      // We use a "lighter" blend mode to make it feel like real additive light
      ctx.globalCompositeOperation = 'screen';
      const bottomGlow = ctx.createRadialGradient(
        width / 2, glowY, 0,
        width / 2, glowY, glowRadius
      );
      bottomGlow.addColorStop(0, `rgba(255, 170, 70, ${glowIntensity})`);
      bottomGlow.addColorStop(0.5, `rgba(255, 120, 40, ${glowIntensity * 0.5})`);
      bottomGlow.addColorStop(1, 'rgba(255, 100, 20, 0)');
      
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
      
      // Ambient warm overlay mimicking the room lighting
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < lanterns.length; i++) {
        const l = lanterns[i];
        const isMobileView = window.innerWidth < 768;
        if (isMobileView && l.id >= 40) continue;
        const currentSway = Math.sin(time * l.swaySpeed + l.swayOffset) * l.swayAmount;
        
        const baseX = l.nx * width;
        const anchorY = -10; // Hang from slightly above screen
        // On mobile, keep cords very short so lanterns cluster at the top
        const baseCordLength = isMobileView ? 20 : 50;
        const maxCordFraction = isMobileView ? 0.04 : 0.45; 
        const actualCordLength = baseCordLength + (window.innerHeight * maxCordFraction) * l.cordFraction * l.zDepth;
        const lanternY = anchorY + actualCordLength;
        const anchorX = baseX;
        const lanternX = baseX + currentSway;

        // Draw Cord
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(lanternX, lanternY - l.height/2);
        ctx.strokeStyle = `rgba(85, 83, 78, ${Math.max(0.2, 0.8 * l.zDepth)})`; // #55534E
        ctx.lineWidth = Math.max(0.5, 1.2 * l.zDepth);
        ctx.stroke();

        const texture = preRenderedLanterns[l.type];
        
        ctx.save();
        ctx.translate(lanternX, lanternY);
        
        // Calculate rotation based on sway
        const angle = Math.atan2(lanternX - anchorX, lanternY - anchorY);
        ctx.rotate(-angle * 0.5);

        // Draw the cached texture centered
        // Responsive scaling: dynamically adjust size based on viewport width
        // They should be slightly smaller to match the image aesthetics perfectly
        const viewportScale = Math.min(0.85, 0.4 + (width / 1440) * 0.45);
        const renderW = texture.width * (l.width / baseW) * viewportScale;
        const renderH = texture.height * (l.height / baseH) * viewportScale;
        
        // Apply atmospheric perspective (fade far lanterns slightly)
        if (l.zDepth < 0.8) {
           ctx.globalAlpha = 0.4 + l.zDepth * 0.6;
        }

        // Fast dynamic drop-shadow using pre-rendered texture
        const offsetX = Math.sin(scrollProgress * Math.PI) * 20 * l.zDepth;
        const offsetY = (15 - scrollProgress * 30) * l.zDepth;
        
        ctx.globalAlpha = 1;
        ctx.drawImage(shadowCanvas, -renderW * 0.4 + offsetX, -renderH * 0.4 + offsetY, renderW * 0.8, renderH * 0.8);

        // Apply atmospheric perspective
        ctx.globalAlpha = (l.zDepth < 0.8 ? 0.4 + l.zDepth * 0.6 : 1);

        ctx.drawImage(texture, -renderW / 2, -renderH / 2, renderW, renderH);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate(performance.now());

    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        
        width = canvas.offsetWidth || window.innerWidth;
        height = canvas.offsetHeight || window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        
        
        
        // Recreate ambient gradient
        ambientGrad = ctx.createLinearGradient(0, 0, 0, height);
        ambientGrad.addColorStop(0, 'rgba(240, 160, 80, 0.25)');
        ambientGrad.addColorStop(1, 'rgba(240, 160, 80, 0.02)');
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
       {/* Paper texture overlay via CSS */}
       <div className="absolute inset-0 paper-texture opacity-40"></div>
       <canvas
        ref={canvasRef}
        className="w-full h-full block"
        
      />
    </div>
  );
}
