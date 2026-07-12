import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for the multi-phase text sequence
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);
  const text4Ref = useRef<HTMLDivElement>(null);
  
  const bambooGroup1 = useRef<SVGGElement>(null);
  const bambooGroup2 = useRef<SVGGElement>(null);
  const bambooGroup3 = useRef<SVGGElement>(null);

  useGSAP(() => {
    // Bamboo sway animations (continuous ambient movement)
    gsap.to(bambooGroup1.current, {
      rotate: 1.5,
      transformOrigin: "50% 100%",
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    gsap.to(bambooGroup2.current, {
      rotate: -1,
      transformOrigin: "50% 100%",
      duration: 6,
      delay: 1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(bambooGroup3.current, {
      rotate: 0.8,
      transformOrigin: "50% 100%",
      duration: 4.5,
      delay: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    // 1. Zoom and pan the background scene slightly
    tl.to('.ink-scene', {
      scale: 1.05,
      y: 50,
      opacity: 0.8,
      ease: 'none',
      duration: 100,
    }, 0);

    // --- MULTI-PHASE TEXT TIMELINES ---
    tl.to(text1Ref.current, {
      scale: 0.8,
      y: -100,
      opacity: 0,
      duration: 25,
      ease: 'power2.inOut'
    }, 0);

    tl.fromTo(text2Ref.current,
      { opacity: 0, y: 50, scale: 0.9, letterSpacing: '0px' },
      { opacity: 1, y: 0, scale: 1, letterSpacing: '8px', duration: 10, ease: 'power2.out' },
      25
    );
    tl.to(text2Ref.current, {
      opacity: 0, y: -50, scale: 1.05, duration: 15, ease: 'power2.in'
    }, 35);

    tl.fromTo(text3Ref.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 10, ease: 'power2.out' },
      50
    );
    tl.to(text3Ref.current, {
      opacity: 0, x: 50, duration: 15, ease: 'power2.in'
    }, 60);

    tl.fromTo(text4Ref.current,
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 10, ease: 'power2.out' },
      80
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-canvas">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-canvas will-change-transform" style={{ perspective: '1200px' }}>
        
        {/* INK WASH BACKGROUND SCENE */}
        <div className="absolute inset-0 ink-scene pointer-events-none overflow-hidden">
          {/* Paper texture overlay via CSS */}
          <div className="absolute inset-0 paper-texture opacity-40"></div>
          
          <svg className="absolute w-full h-full" style={{ pointerEvents: 'none' }}>
            <defs>
              <linearGradient id="bamboo-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2A2A28" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#111111" stopOpacity="0.95" />
                <stop offset="70%" stopColor="#111111" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#2A2A28" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="bamboo-grad-light" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#55534E" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#2A2A28" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#55534E" stopOpacity="0.4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mountains in background (SVG) - removed mix-blend-multiply for performance */}
          <svg className="absolute bottom-[-5%] left-0 w-[120%] h-[60%] text-ink opacity-60" viewBox="0 0 1000 400" preserveAspectRatio="none">
            {/* Distant mountains */}
            <path fill="currentColor" fillOpacity="0.15" d="M0,350 Q100,280 250,300 T550,250 T800,280 T1000,220 L1000,400 L0,400 Z" />
            {/* Midground mountains */}
            <path fill="currentColor" fillOpacity="0.3" d="M0,380 Q150,300 350,330 T650,280 T900,320 T1000,280 L1000,400 L0,400 Z" />
            {/* Foreground hills/shoreline */}
            <path fill="currentColor" fillOpacity="0.5" d="M-50,400 Q150,340 300,360 T600,330 T850,360 T1050,340 L1050,450 L-50,450 Z" />
            <path fill="#2C2C2A" fillOpacity="0.1" d="M100,370 Q150,360 200,370 Q150,380 100,370 Z M500,340 Q550,335 600,345 Q550,355 500,340 Z" />
          </svg>

          {/* Foreground Bamboo */}
          {/* Changed viewbox and simplified paths for more realistic look while keeping paths light */}
          <svg className="absolute top-[-5%] left-[-2%] w-[55%] h-[110%] opacity-90" viewBox="0 0 500 1200" preserveAspectRatio="xMidYMax slice" style={{ willChange: 'transform' }}>
            {/* Main Thick Stalk */}
            <g ref={bambooGroup1} style={{ willChange: 'transform' }}>
              {/* Segment 1 (bottom) */}
              <path fill="url(#bamboo-grad)" d="M130,1200 L160,1200 L155,900 L135,900 Z" />
              <path fill="url(#bamboo-grad)" d="M135,900 C135,890 155,890 155,900 Z" /> {/* Node */}
              
              {/* Segment 2 */}
              <path fill="url(#bamboo-grad)" d="M136,895 L154,895 L148,550 L138,550 Z" />
              <path fill="url(#bamboo-grad)" d="M138,550 C138,542 148,542 148,550 Z" /> {/* Node */}

              {/* Segment 3 */}
              <path fill="url(#bamboo-grad)" d="M139,545 L147,545 L144,200 L140,200 Z" />
              <path fill="url(#bamboo-grad)" d="M140,200 C140,195 144,195 144,200 Z" /> {/* Node */}

              {/* Segment 4 */}
              <path fill="url(#bamboo-grad)" d="M141,195 L143,195 L143,-50 L141,-50 Z" />

              {/* Leaves grouped at nodes */}
              <g fill="#111111" fillOpacity="0.85">
                {/* Node 1 Leaves */}
                <path d="M155,900 Q200,880 250,950 Q210,910 155,910 Z" />
                <path d="M155,900 Q210,850 280,870 Q220,890 155,905 Z" />
                <path d="M135,900 Q90,880 40,930 Q80,910 135,910 Z" />
                <path d="M135,900 Q70,850 20,840 Q70,880 135,895 Z" />
                
                {/* Node 2 Leaves */}
                <path d="M148,550 Q200,520 270,580 Q220,550 148,560 Z" />
                <path d="M148,550 Q220,490 300,480 Q240,530 148,555 Z" />
                <path d="M138,550 Q80,510 20,530 Q70,540 138,560 Z" />

                {/* Node 3 Leaves */}
                <path d="M144,200 Q180,160 250,180 Q200,190 144,210 Z" />
                <path d="M144,200 Q210,120 290,100 Q220,160 144,205 Z" />
                <path d="M140,200 Q80,150 10,130 Q70,180 140,210 Z" />
                <path d="M140,200 Q100,100 40,50 Q90,140 140,195 Z" />
              </g>
            </g>

            {/* Thinner Secondary Stalk */}
            <g ref={bambooGroup2} style={{ willChange: 'transform' }}>
              <path fill="url(#bamboo-grad-light)" d="M250,1200 L265,1200 L260,850 L250,850 Z" />
              <path fill="url(#bamboo-grad-light)" d="M250,850 C250,845 260,845 260,850 Z" />
              
              <path fill="url(#bamboo-grad-light)" d="M251,847 L259,847 L256,450 L252,450 Z" />
              <path fill="url(#bamboo-grad-light)" d="M252,450 C252,446 256,446 256,450 Z" />
              
              <path fill="url(#bamboo-grad-light)" d="M252,448 L255,448 L254,0 L253,0 Z" />

              {/* Leaves */}
              <g fill="#2A2A28" fillOpacity="0.6">
                <path d="M260,850 Q310,830 380,880 Q320,860 260,855 Z" />
                <path d="M260,850 Q330,800 410,790 Q340,830 260,845 Z" />
                <path d="M250,850 Q200,820 150,850 Q210,840 250,855 Z" />

                <path d="M256,450 Q300,420 370,440 Q310,445 256,455 Z" />
                <path d="M256,450 Q320,380 400,340 Q330,420 256,445 Z" />
                <path d="M252,450 Q200,400 130,370 Q200,430 252,455 Z" />
              </g>
            </g>

            {/* Faded Background Stalk */}
            <g ref={bambooGroup3} style={{ willChange: 'transform' }}>
              <path fill="#55534E" fillOpacity="0.3" d="M50,1200 L65,1200 L60,800 L50,800 Z" />
              <path fill="#55534E" fillOpacity="0.3" d="M51,798 L59,798 L56,350 L53,350 Z" />
              <path fill="#55534E" fillOpacity="0.3" d="M53,348 L55,348 L55,-50 L54,-50 Z" />
              
              <g fill="#55534E" fillOpacity="0.25">
                <path d="M60,800 Q100,780 150,820 Q110,800 60,805 Z" />
                <path d="M60,800 Q120,750 180,720 Q120,780 60,795 Z" />
                <path d="M56,350 Q100,320 150,330 Q110,340 56,355 Z" />
                <path d="M56,350 Q110,280 170,250 Q110,320 56,345 Z" />
              </g>
            </g>
          </svg>
        </div>
        
        {/* PHASE 1: The Intro */}
        <div ref={text1Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center will-change-transform z-10">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 select-none overflow-hidden">
            <span className="font-serif text-[30vh] md:text-[60vh] text-ink translate-y-[-5%]">義</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif text-ink mb-6 tracking-tight relative z-10">
            Peach Garden
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-ink/60 font-sans max-w-2xl leading-relaxed tracking-wide relative z-10">
            Heritage Modernism
          </p>
        </div>

        {/* PHASE 2: The Smoke / Atmosphere */}
        <div ref={text2Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center will-change-transform opacity-0 z-10">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 select-none overflow-hidden">
            <span className="font-serif text-[30vh] md:text-[60vh] text-ink translate-y-[-5%]">桃</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-ink uppercase opacity-100 relative z-10">
            The Essence
          </h2>
        </div>

        {/* PHASE 3: The Assembly */}
        <div ref={text3Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center will-change-transform opacity-0 z-10">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 select-none overflow-hidden">
            <span className="font-serif text-[30vh] md:text-[60vh] text-ink translate-y-[-5%]">園</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif text-ink mb-4 relative z-10">
            A New Era
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-cinnabar font-sans font-light tracking-wide relative z-10">
            Tradition meets the present
          </p>
        </div>

        {/* PHASE 4: The Finale */}
        <div ref={text4Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center will-change-transform opacity-0 z-10">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
            <span className="font-serif text-[30vh] md:text-[60vh] text-ink translate-y-[-5%]">真</span>
          </div>
          <div className="bg-canvas/80 backdrop-blur-sm px-6 sm:px-12 py-8 sm:py-10 rounded-xl border border-ink/20 pointer-events-auto shadow-2xl flex flex-col items-center relative z-10 w-[90%] max-w-lg">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink mb-6 sm:mb-8 text-balance">
              Enter the Garden
            </h2>
            <button className="px-8 sm:px-10 py-3 sm:py-4 bg-cinnabar hover:bg-[#8B2C2C] text-ink font-sans tracking-widest uppercase rounded-sm shadow-xl transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap">
              Begin Journey
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
