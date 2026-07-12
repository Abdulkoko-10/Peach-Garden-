import { useRef, useState, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import ProductCanvas from './ProductCanvas';
import ReservationWizard from './ReservationWizard';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const PhoenixChickenShowcase = memo(function PhoenixChickenShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  
  const text1Ref = useRef<HTMLDivElement>(null);
  const finalCardRef = useRef<HTMLDivElement>(null);
  
  const [isClipped, setIsClipped] = useState(false);
  const [extras, setExtras] = useState({
    sausage: false,
    cheese: false,
    garlicSauce: false,
  });

  const basePrice = 3500;
  const totalPrice = basePrice + 
    (extras.sausage ? 500 : 0) + 
    (extras.cheese ? 800 : 0) + 
    (extras.garlicSauce ? 200 : 0);

  useGSAP(() => {
    // We use a 700vh container, but the image sequence finishes at 70%.
    // This gives us the last 30% of the scroll to interact with the final card.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    // text1: Intro to the meat slicing (now playing right before final card)
    tl.fromTo(text1Ref.current, 
      { opacity: 0, scale: 0.8, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 10, ease: 'power2.out' },
      40
    );
    tl.to(text1Ref.current, {
      opacity: 0, scale: 1.2, filter: 'blur(10px)', duration: 10, ease: 'power2.in'
    }, 55);

    // Final card: The image sequence finishes at 70. We animate the card in from 60 to 70.
    // It stays visible from 70 to 100 as the user continues to scroll.
    tl.fromTo(finalCardRef.current,
      { opacity: 0, y: 100, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 10, ease: 'power3.out', pointerEvents: 'auto' },
      60
    );

    // Force the timeline to have a duration of 100 so it aligns perfectly with ProductCanvas
    tl.to({}, { duration: 25 }, 70);

    // Fade out to cream background at the very end to transition to the next section
    const fadeOutOverlay = containerRef.current?.querySelector('.fade-out-overlay');
    if (fadeOutOverlay) {
      tl.to(fadeOutOverlay, {
        opacity: 1,
        duration: 5,
        ease: 'none'
      }, 95);
    }

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full">
      <ProductCanvas 
        folderPath="Goldenphoenix" 
        baseName="GoldenPhoenix_" 
        frameCount={121}
        containerHeight="700vh"
        sequenceDuration={70}
        scrollTriggerEnd="bottom bottom"
      >
        {/* Layered Tailwind Overlay for Typography & UI */}
        
        <div ref={text1Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center will-change-transform opacity-0 lg:mix-blend-normal mix-blend-screen z-10">
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-[var(--color-cinnabar)] lg:text-[#2a170a] mb-4 drop-shadow-2xl lg:drop-shadow-none tracking-tight">
            {t('showcaseText1Title')}
          </h2>
          <p className="text-xl md:text-2xl text-stone-200 lg:text-[#5c4033] font-light max-w-xl drop-shadow-md lg:drop-shadow-none">
            {t('showcaseText1Desc')}
          </p>
        </div>



        <div ref={finalCardRef} className="absolute inset-y-0 right-0 lg:left-0 flex items-center justify-end lg:justify-center pointer-events-none pr-0 z-20 overflow-hidden will-change-transform">
          <div 
            className={`relative flex items-center transition-transform duration-500 ease-in-out pointer-events-auto ${isClipped ? 'translate-x-[calc(100%-2rem)] md:translate-x-[calc(100%-3rem)] lg:translate-x-0' : 'translate-x-0'} pr-6 md:pr-12 lg:pr-0`}
          >
            {/* Toggle Button */}
            <button 
              onClick={() => setIsClipped(!isClipped)}
              className="absolute top-[30%] -translate-y-1/2 -left-4 md:-left-6 lg:hidden bg-[var(--color-ink)]/60 backdrop-blur-md p-2 rounded-full border border-[var(--color-cinnabar)]/30 text-white hover:text-[var(--color-cinnabar)] hover:scale-110 transition-all shadow-lg z-30 flex items-center justify-center cursor-pointer"
              title={isClipped ? "Show Menu" : "Hide Menu"}
            >
              {isClipped ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
            </button>

            <div className="bg-[#f5f4ef]/95 backdrop-blur-xl rounded-3xl border border-[#8B2C2C]/20 shadow-2xl w-[90vw] sm:w-[450px] h-[75vh] max-h-[700px] min-h-[500px] overflow-hidden flex flex-col relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[url('https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public/backgrounds/cherry-blossom.png')] bg-cover bg-no-repeat opacity-5 pointer-events-none mix-blend-multiply" />
              <ReservationWizard />
            </div>
          </div>
        </div>
        
        {/* Fade out to cream background overlay */}
        <div className="fade-out-overlay absolute inset-0 bg-[#f5f4ef] opacity-0 pointer-events-none z-30"></div>

      </ProductCanvas>
    </div>
  );
});

export default PhoenixChickenShowcase;
