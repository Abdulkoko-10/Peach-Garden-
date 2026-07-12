import { useEffect, useRef, forwardRef, useImperativeHandle, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface ProductCanvasProps {
  folderPath?: string;
  baseName?: string;
  fullPathBase?: string;
  frameCount: number;
  scrollTriggerEnd?: string;
  containerHeight?: string;
  sequenceDuration?: number; // 0 to 100, how much of the timeline the image sequence takes
  children?: ReactNode;
}

export interface ProductCanvasRef {
  container: HTMLDivElement | null;
  timeline: gsap.core.Timeline | null;
}

const ProductCanvas = forwardRef<ProductCanvasRef, ProductCanvasProps & { fullPathBase?: string }>(({
  folderPath,
  baseName,
  fullPathBase,
  frameCount,
  scrollTriggerEnd = 'bottom bottom',
  containerHeight = '500vh',
  sequenceDuration = 100,
  children
}, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const seq = useRef({ frame: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useImperativeHandle(ref, () => ({
    container: containerRef.current,
    get timeline() {
      return timelineRef.current;
    }
  }));

  useEffect(() => {
    // Smart Asset Preloading Strategy
    const images: HTMLImageElement[] = [];
    imagesRef.current = images; // Clear existing first
    
    // Greedily load first 15 frames
    const greedyLoadCount = Math.min(15, frameCount);
    
    const loadImage = (i: number) => {
      const img = new Image();
      const num = (i + 1).toString().padStart(3, '0');
      
      const localPath = fullPathBase ? `${fullPathBase}${num}.jpg` : `/${folderPath}/${baseName}${num}.jpg`;
      const localSrc = localPath;
      const githubSrc = fullPathBase 
        ? `https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public${localPath}`
        : `https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public/${folderPath}/${baseName}${num}.jpg`;

      img.onload = () => {
        if (i === 0) render(); // render first frame when it loads
      };
      
      let retried = false;
      img.onerror = () => {
        if (!retried) {
          retried = true;
          // Defer fallback to avoid main thread blocking
          setTimeout(() => { img.src = githubSrc; }, 0);
        }
      };

      img.src = localSrc;
      images[i] = img;
    };

    // 1. Greedily load initial frames
    for (let i = 0; i < greedyLoadCount; i++) {
      loadImage(i);
    }

    // 2. Lazily load the rest in the background without blocking the main thread
    if (frameCount > greedyLoadCount) {
      setTimeout(() => {
        for (let i = greedyLoadCount; i < frameCount; i++) {
          // Use requestIdleCallback if available, or a slight delay for lazy load
          if ('requestIdleCallback' in window) {
            (window as any).requestIdleCallback(() => loadImage(i));
          } else {
            setTimeout(() => loadImage(i), (i - greedyLoadCount) * 10);
          }
        }
      }, 500); // Wait half a second before starting background load
    }

    // Aggressive garbage collection on unmount
    return () => {
      images.forEach(img => {
        img.onload = null;
        img.onerror = null;
        img.src = '';
      });
      imagesRef.current = [];
    };
  }, [folderPath, baseName, frameCount, fullPathBase]);

  const render = () => {
    if (!canvasRef.current) return;
    const frameIndex = Math.round(seq.current.frame);
    if (!imagesRef.current[frameIndex]) return;
    
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    
    const img = imagesRef.current[frameIndex];
    if (!img.complete || img.naturalWidth === 0) return;
    
    // Match canvas internal resolution to the source image resolution
    if (canvas.width !== img.naturalWidth) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0);
  };

  useGSAP(() => {
    // Initial render attempt in case images are already loaded
    render();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: scrollTriggerEnd,
        scrub: 1, // Fluid interactive playback
      },
    });
    
    timelineRef.current = tl;

    // MASTER FRAME SEQUENCE: Animates from frame 0 to frameCount - 1
    tl.to(seq.current, {
      frame: frameCount - 1,
      ease: 'none',
      onUpdate: render,
      duration: sequenceDuration,
    }, 0);

    // If sequenceDuration is less than 100, add empty space so the timeline extends to 100
    if (sequenceDuration < 100) {
      tl.to({}, { duration: 100 - sequenceDuration }, sequenceDuration);
    }

    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
  }, { scope: containerRef, dependencies: [frameCount, scrollTriggerEnd, sequenceDuration] });

  return (
    <div ref={containerRef} className="relative w-full bg-[var(--color-ink)] lg:bg-transparent" style={{ height: containerHeight }}>
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden flex lg:flex-row items-center justify-center bg-black lg:bg-transparent will-change-transform" style={{ perspective: '1200px' }}>
        
        {/* Desktop Left Column / Mobile Overlay Layer */}
        <div className="absolute inset-0 z-10 lg:relative lg:w-1/2 lg:h-full lg:z-auto">
          {children}
        </div>

        {/* Desktop Right Column / Mobile Canvas Layer */}
        <div className="absolute inset-0 z-0 lg:relative lg:w-1/2 lg:h-full lg:z-auto lg:flex lg:items-center lg:justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover lg:max-h-[95vh] lg:max-w-[95%] lg:aspect-[9/16] lg:object-contain lg:mx-auto will-change-transform lg:rounded-2xl lg:shadow-2xl"
          />
        </div>

      </div>
    </div>
  );
});

export default ProductCanvas;
