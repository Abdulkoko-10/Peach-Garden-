import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConciergeBell, UtensilsCrossed, Leaf, Croissant, CupSoda, Menu as MenuIcon, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const categories = [
  { name: 'All', langKey: 'catAll', icon: Leaf, subItems: [] },
  { name: 'Roasted Herbal Duck', langKey: 'catDuck', icon: ConciergeBell, subItems: [
    { name: 'Roasted Herbal Duck Rice', langKey: 'duckRice', id: 'duckRice' },
    { name: 'Roasted Herbal Drumstick Duck Rice', langKey: 'drumstickDuckRice', id: 'drumstickDuckRice' },
    { name: 'Roasted Herbal Duck Noodles', langKey: 'duckNoodles', id: 'duckNoodles' },
    { name: 'Roasted Herbal Drumstick Duck Noodles', langKey: 'drumstickDuckNoodles', id: 'drumstickDuckNoodles' },
    { name: 'Roasted Herbal Duck', langKey: 'duck', id: 'duck' }
  ] },
  { name: 'Chicken', langKey: 'catChicken', icon: UtensilsCrossed, subItems: [
    { name: 'Golden Phoenix Chicken', langKey: 'phoenixChicken', id: 'phoenixChicken' },
    { name: 'Golden Phoenix Chicken Rice', langKey: 'phoenixChickenRice', id: 'phoenixChickenRice' },
    { name: 'Ancient Roasted Chicken Rice', langKey: 'ancientChickenRice', id: 'ancientChickenRice' },
    { name: 'Ancient Roasted Chicken', langKey: 'ancientChicken', id: 'ancientChicken' }
  ] },
  { name: 'Noodles', langKey: 'catNoodles', icon: UtensilsCrossed, subItems: [
    { name: 'Peach Garden Flamed Noodles', langKey: 'flamedNoodles', id: 'flamedNoodles' },
    { name: 'Duck Egg River Noodles', langKey: 'duckEggRiverNoodles', id: 'duckEggRiverNoodles' },
    { name: 'Curry Stream Noodles', langKey: 'curryStreamNoodles', id: 'curryStreamNoodles' },
    { name: 'Warrior Noodles', langKey: 'warriorNoodles', id: 'warriorNoodles' },
  ] },
  { name: 'Sides & Desserts', langKey: 'catSidesDesserts', icon: Croissant, subItems: [
    { name: 'Stewed Apple Essence Soup', langKey: 'appleSoup', id: 'appleSoup' },
    { name: 'Garlic Oil Vegetables', langKey: 'garlicVeg', id: 'garlicVeg' },
    { name: 'Fragrant Rice', langKey: 'fragrantRice', id: 'fragrantRice' },
    { name: 'Braised Egg', langKey: 'braisedEgg', id: 'braisedEgg' },
    { name: 'Celestial Bun', langKey: 'celestialBun', id: 'celestialBun' },
    { name: 'Phoenix Among The Clouds', langKey: 'phoenixClouds', id: 'phoenixClouds' },
    { name: 'Jade Feathers', langKey: 'jadeFeathers', id: 'jadeFeathers' },
    { name: 'Crimson Feathers', langKey: 'crimsonFeathers', id: 'crimsonFeathers' },
    { name: 'Mr. Robert', langKey: 'mrRobert', id: 'mrRobert' },
    { name: 'Jiang Gong', langKey: 'jiangGong', id: 'jiangGong' },
    { name: 'Lucky Star', langKey: 'luckyStar', id: 'luckyStar' },
    { name: 'Lemongrass Pandan Mist', langKey: 'lemongrassMist', id: 'lemongrassMist' },
    { name: 'I Love You', langKey: 'iLoveYou', id: 'iLoveYou' },
  ] },
  { name: 'Drinks', langKey: 'catDrinks', icon: CupSoda, subItems: [
    { name: 'Chinese Tea', langKey: 'chineseTea', id: 'chineseTea' },
    { name: 'Teh', langKey: 'teh', id: 'teh' },
    { name: 'Teh O\'', langKey: 'teho', id: 'teho' },
    { name: 'Teh C\'', langKey: 'tehc', id: 'tehc' },
    { name: 'Teh Tarik', langKey: 'tehTarik', id: 'tehTarik' },
    { name: 'Kopi', langKey: 'kopi', id: 'kopi' },
    { name: 'Kopi O\'', langKey: 'kopio', id: 'kopio' },
    { name: 'Kopi C\'', langKey: 'kopic', id: 'kopic' },
    { name: 'Milo', langKey: 'milo', id: 'milo' },
    { name: 'Lemon', langKey: 'lemon', id: 'lemon' },
    { name: 'Lemon Tea', langKey: 'lemonTea', id: 'lemonTea' },
    { name: 'Honey Lemon', langKey: 'honeyLemon', id: 'honeyLemon' },
    { name: 'Soft Drinks', langKey: 'softDrinks', id: 'softDrinks' },
    { name: 'Lo Han Guo', langKey: 'loHanGuo', id: 'loHanGuo' },
    { name: 'Signature Sago Milk Tea', langKey: 'sagoMilkTea', id: 'sagoMilkTea' },
    { name: 'Rose Blossom Sago Milk Tea', langKey: 'roseSagoMilkTea', id: 'roseSagoMilkTea' },
  ] }
];

interface KnifeNavbarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  activeProduct?: string;
  setActiveProduct?: (product: string) => void;
}

export default function KnifeNavbar({ activeCategory, setActiveCategory, activeProduct, setActiveProduct }: KnifeNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const { t } = useLanguage();

  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    
    // Toggle subMenu logic
    const category = categories.find(c => c.name === categoryName);
    if (category && category.subItems && category.subItems.length > 0) {
      if (activeSubMenu === categoryName) {
         // It's already open, but we just clicked the category again. We can leave it or toggle it.
         // Wait, the prompt says "it first goes to that location then opens up the options"
      } else {
         setActiveSubMenu(categoryName);
      }
    } else {
      setActiveSubMenu(null);
    }
  };

  const handleSubItemClick = (id: string) => {
     if (setActiveProduct) {
       setActiveProduct(id);
     }
     setActiveSubMenu(null);
     if (isMobile) setIsOpen(false);
  };


  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsScrolling(false), 150);

      const currentScrollY = window.scrollY;
      if (currentScrollY > 100 && currentScrollY > lastScrollY) {
        setIsHidden(true); // scrolling down
        setActiveSubMenu(null); // close submenu on hide
      } else if (currentScrollY < lastScrollY) {
        setIsHidden(false); // scrolling up
      }
      lastScrollY = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
      if (window.innerWidth > 1024) setIsOpen(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Desktop (Horizontal Knife)
  if (!isMobile) {
    return (
      <motion.nav
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: isHidden ? -150 : 0, x: "-50%", opacity: isHidden ? 0 : 1 }}
        transition={{ type: 'spring', damping: 22, stiffness: 100 }}
        className={`fixed top-12 left-1/2 z-50 flex items-start drop-shadow-[0_20px_25px_rgba(40,30,20,0.15)] h-[72px] group will-change-transform`}
      >
        {/* BLADE */}
        <div className="h-[72px] bg-gradient-to-b from-[#FEFCF9] via-[#F4EFEA] to-[#E6E1D7] rounded-l-[36px] flex items-center pl-4 pr-8 relative z-10 shadow-[inset_0_2px_6px_rgba(255,255,255,0.9),inset_0_-3px_5px_rgba(0,0,0,0.08),0_4px_10px_rgba(0,0,0,0.05)] border-y border-l border-[#D9D5CB]">
          
          {/* Animated Glint */}
          <div className="absolute inset-0 rounded-l-[36px] overflow-hidden pointer-events-none z-30">
             <div className="absolute top-0 bottom-0 w-[60px] bg-gradient-to-r from-transparent via-white/80 to-transparent animate-glint blur-[1px]"></div>
          </div>
          
          {/* Bottom sharp edge highlight */}
          <div className="absolute bottom-0 left-6 right-0 h-[2px] bg-gradient-to-b from-white/10 via-white/80 to-[#9A968E] shadow-[0_1px_1px_rgba(0,0,0,0.05)] pointer-events-none opacity-90 z-20 rounded-bl-full"></div>
          
          {/* Logo */}
          <div className="mr-6 ml-4 flex items-center justify-center relative z-10">
              <img src="https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public/logo.jpg" alt="Peach Garden Logo" className="w-10 h-10 object-cover rounded-full border border-ink/20 shadow-sm drop-shadow-[0_1px_0_rgba(255,255,255,1)]" />
          </div>

          {/* HOME Active Block */}
          <button onClick={() => setActiveCategory('All')} className="h-[56px] w-[92px] bg-gradient-to-b from-[#FFFFFF] to-[#FAF8F5] rounded-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(255,255,255,1)] border border-[#EAE6DD] flex flex-col items-center justify-center relative mr-8 group cursor-pointer transition-transform hover:scale-[1.02] outline-none">
               <span className={`font-bold tracking-[0.25em] text-[9px] mt-1 transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === 'All' ? 'text-cinnabar' : 'text-ink group-hover:text-ink/70'}`}>{t('catAll')}</span>
               <div className={`w-5 h-[1.5px] rounded-full mt-2.5 transition-colors ${activeCategory === 'All' ? 'bg-cinnabar' : 'bg-transparent'}`}></div>
          </button>

          {/* Link group */}
          <div className="flex items-center space-x-4 md:space-x-6 lg:space-x-10 h-full px-2">
              {categories.slice(1).map(category => (
                  <div key={category.name} className="relative h-full flex flex-col justify-center">
                    <button onClick={() => handleCategoryClick(category.name)} className="flex flex-col items-center justify-center group px-1 h-full relative outline-none">
                        <category.icon className={`w-[20px] h-[20px] stroke-[1.2] mb-2.5 transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === category.name ? 'text-cinnabar' : 'text-ink/60 group-hover:text-ink/80'}`} />
                        <span className={`font-bold tracking-[0.1em] lg:tracking-[0.2em] text-[8px] uppercase transition-colors whitespace-nowrap drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === category.name ? 'text-cinnabar' : 'text-ink group-hover:text-ink/70'}`}>{t(category.langKey)}</span>
                    </button>
                    {/* Desktop SubMenu */}
                    <AnimatePresence>
                      {activeSubMenu === category.name && category.subItems && category.subItems.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-[80px] left-1/2 -translate-x-1/2 bg-canvas border border-ink/10 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] p-2 min-w-[140px] flex flex-col items-center z-50 before:content-[''] before:absolute before:-top-[6px] before:left-1/2 before:-translate-x-1/2 before:w-3 before:h-3 before:bg-canvas before:border-l before:border-t before:border-ink/10 before:rotate-45"
                        >
                           {category.subItems.map(item => (
                              <button 
                                key={item.id} 
                                onClick={() => handleSubItemClick(item.id)}
                                className="w-full text-center py-2 px-4 hover:bg-ink/5 text-ink hover:text-cinnabar rounded-lg transition-colors font-serif text-sm relative z-10"
                              >
                                {t(item.langKey)}
                              </button>
                           ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
              ))}
          </div>
        </div>

        {/* BOLSTER (The angled silver connector) */}
        <div className="h-[72px] w-[48px] -ml-[20px] relative z-20 overflow-hidden shadow-[-4px_0_6px_rgba(0,0,0,0.15),4px_0_6px_rgba(0,0,0,0.1)] flex items-center justify-center"
             style={{ clipPath: 'polygon(16px 0, 100% 0, 100% 56px, 0 72px)' }}>
             {/* Base metallic color */}
             <div className="absolute inset-0 bg-[#A6A6A6]"></div>
             
             {/* Brushed Metal SVG Overlay */}
             <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-soft-light z-10">
                 <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                     <filter id="brushed-metal-bolster-h">
                         <feTurbulence type="fractalNoise" baseFrequency="0.01 0.8" numOctaves="3" result="noise" />
                         <feColorMatrix type="saturate" values="0" />
                     </filter>
                     <rect width="100%" height="100%" filter="url(#brushed-metal-bolster-h)" fill="white" />
                 </svg>
             </div>
             
             {/* Horizontal reflections (cylinder) */}
             <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-[#8F8F8F] to-[#4D4D4D] opacity-90"></div>
             {/* Intense top highlight */}
             <div className="absolute top-0 left-0 right-0 h-[10px] bg-gradient-to-b from-[#FFFFFF] to-transparent"></div>
             {/* Bottom ambient bounce */}
             <div className="absolute bottom-0 left-0 right-0 h-[8px] bg-gradient-to-t from-[#D4D4D4] to-transparent"></div>
             {/* Left-to-right shading for the angled cut */}
             <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20 mix-blend-overlay"></div>
             
             {/* Sharp edge highlight for the angle */}
             <div className="absolute top-[-2px] bottom-[-2px] left-[15.5px] w-[3px] bg-gradient-to-b from-white via-white/90 to-transparent shadow-[1px_0_3px_rgba(255,255,255,0.9)]"
                  style={{ transform: 'rotate(22deg) scaleY(1.5)', transformOrigin: 'top left' }}></div>

             {/* '義' calligraphy silhouette on bolster */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-overlay opacity-50 z-20" style={{ transform: 'translateX(6px)' }}>
                <span className="font-jp font-bold text-[32px] text-ink" style={{ filter: 'blur(0.5px)' }}>義</span>
             </div>
        </div>

        {/* HANDLE */}
        <div className="-ml-[2px] h-[56px] w-[180px] bg-gradient-to-b from-[#1C1C1E] to-[#0A0A0B] rounded-r-[28px] relative z-0 flex items-center justify-end pr-6 shadow-[inset_0_2px_3px_rgba(255,255,255,0.1),inset_0_-6px_10px_rgba(0,0,0,0.8),inset_-6px_0_12px_rgba(0,0,0,0.6),0_6px_12px_rgba(0,0,0,0.2)] border-y border-r border-[#000000]">
             {/* Top soft highlight */}
             <div className="absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-b from-white/10 to-transparent rounded-tr-[28px] pointer-events-none"></div>

             {/* Red Seal Stamp */}
             <div className="w-[18px] h-[18px] rounded-[2px] bg-cinnabar border border-[#8B2C2C] flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.6)] z-10 relative">
                 <span className="text-canvas font-jp font-bold text-[10px] leading-none" style={{ transform: 'scale(0.9)' }}>義</span>
             </div>
        </div>
      </motion.nav>
    );
  }

  // Mobile (Vertical Cleaver & FAB)
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#2B1B10]/40 z-40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Open State: Vertical Cleaver Drawer */}
      <AnimatePresence>
         {isOpen && (
           <motion.nav
             className={`fixed top-0 right-0 h-[100dvh] w-[120px] z-50 flex flex-col drop-shadow-[-20px_0_30px_rgba(40,30,20,0.25)] pointer-events-none group will-change-transform ${isScrolling ? 'animate-blade-vibrate' : ''}`}
             initial={{ x: '100%' }}
             animate={{ x: '0%' }}
             exit={{ x: '100%' }}
             transition={{ type: 'spring', damping: 25, stiffness: 200 }}
           >
             <div className="flex flex-col w-full h-full pointer-events-auto items-end pr-4 py-8">
               
               {/* BLADE (Top) */}
               <div className="flex-1 w-[100px] bg-gradient-to-r from-[#FEFCF9] via-[#F4EFEA] to-[#E6E1D7] rounded-t-[50px] relative z-10 border-x border-t border-[#D9D5CB] shadow-[inset_2px_0_6px_rgba(255,255,255,0.9),inset_-3px_0_5px_rgba(0,0,0,0.08),4px_0_10px_rgba(0,0,0,0.05)] overflow-hidden">
                  
                  {/* Animated Glint */}
                  <div className="absolute inset-0 rounded-t-[50px] overflow-hidden pointer-events-none z-30">
                     <div className="absolute left-0 right-0 h-[60px] bg-gradient-to-b from-transparent via-white/80 to-transparent animate-glint-vertical blur-[1px]"></div>
                  </div>

                  {/* Sharp edge highlight (Left side) */}
                  <div className="absolute top-8 left-0 bottom-6 w-[2px] bg-gradient-to-r from-white/10 via-white/80 to-[#9A968E] shadow-[1px_0_1px_rgba(0,0,0,0.05)] pointer-events-none opacity-90 z-20 rounded-tl-full"></div>

                  {/* Inner Scrolling Container */}
                  <div className="absolute inset-0 overflow-y-auto overflow-x-hidden blade-scrollbar flex flex-col items-center py-10 z-40">
                      {/* Logo */}
                      <div className="mt-2 mb-6">
                         <img src="https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public/logo.jpg" alt="Peach Garden Logo" className="w-10 h-10 object-cover rounded-full border border-ink/20 shadow-sm drop-shadow-[0_1px_0_rgba(255,255,255,1)]" />
                      </div>

                      {/* HOME Active Block */}
                      <button onClick={() => { setActiveCategory('All'); setIsOpen(false); }} className="w-[74px] h-[74px] bg-gradient-to-r from-[#FFFFFF] to-[#FAF8F5] rounded-[18px] shadow-[3px_0_8px_rgba(0,0,0,0.06),inset_1px_0_2px_rgba(255,255,255,1)] border border-[#EAE6DD] flex flex-col items-center justify-center relative mb-8 group cursor-pointer transition-transform hover:scale-[1.02] outline-none">
                           <span className={`font-bold tracking-[0.25em] text-[9px] mt-2 transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === 'All' ? 'text-cinnabar' : 'text-ink group-hover:text-ink/70'}`}>{t('catAll')}</span>
                           <div className={`w-5 h-[1.5px] rounded-full mt-3 transition-colors ${activeCategory === 'All' ? 'bg-cinnabar' : 'bg-transparent'}`}></div>
                      </button>

                      {/* Links */}
                      <div className="flex flex-col items-center space-y-8 w-full pb-8">
                         {categories.slice(1).map((category) => (
                            <div key={category.name} className="flex flex-col items-center w-full relative">
                              <button onClick={() => handleCategoryClick(category.name)} className="flex flex-col items-center justify-center group w-full relative outline-none mb-2">
                                 <category.icon className={`w-[22px] h-[22px] stroke-[1.2] mb-3 transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === category.name ? 'text-cinnabar' : 'text-ink/60 group-hover:text-ink/80'}`} />
                                 <span className={`font-bold tracking-[0.2em] text-[8px] uppercase transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,1)] ${activeCategory === category.name ? 'text-cinnabar' : 'text-ink group-hover:text-ink/70'}`}>{t(category.langKey)}</span>
                              </button>
                              
                              {/* Mobile SubMenu */}
                              <AnimatePresence>
                                {activeSubMenu === category.name && category.subItems && category.subItems.length > 0 && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden w-[80%] flex flex-col items-center bg-canvas/50 rounded-xl mt-2 border border-ink/10"
                                  >
                                     {category.subItems.map(item => (
                                        <button 
                                          key={item.id} 
                                          onClick={() => handleSubItemClick(item.id)}
                                          className="w-full text-center py-3 px-2 border-b border-ink/5 last:border-b-0 text-ink/80 hover:text-cinnabar text-xs uppercase tracking-[0.1em] font-medium transition-colors"
                                        >
                                          {t(item.langKey)}
                                        </button>
                                     ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                         ))}
                      </div>
                  </div>
               </div>

               {/* BOLSTER (Middle Connector) */}
               <div className="h-[48px] w-[100px] -mt-[20px] relative z-20 overflow-hidden shadow-[0_-4px_6px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center"
                    style={{ clipPath: 'polygon(0 0, 100% 20px, 100% 48px, 24px 48px, 0 48px)' }}>
                    {/* Metallic gradients rotated for vertical */}
                    <div className="absolute inset-0 bg-[#A6A6A6]"></div>
                    
                    {/* Brushed Metal SVG Overlay */}
                    <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-soft-light z-10">
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                            <filter id="brushed-metal-bolster-v">
                                <feTurbulence type="fractalNoise" baseFrequency="0.8 0.01" numOctaves="3" result="noise" />
                                <feColorMatrix type="saturate" values="0" />
                            </filter>
                            <rect width="100%" height="100%" filter="url(#brushed-metal-bolster-v)" fill="white" />
                        </svg>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#8F8F8F] to-[#4D4D4D] opacity-90"></div>
                    {/* Intense left highlight */}
                    <div className="absolute top-0 bottom-0 left-0 w-[10px] bg-gradient-to-r from-[#FFFFFF] to-transparent"></div>
                    {/* Right ambient bounce */}
                    <div className="absolute top-0 bottom-0 right-0 w-[8px] bg-gradient-to-l from-[#D4D4D4] to-transparent"></div>
                    {/* Top-to-bottom shading for the angled cut */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20 mix-blend-overlay"></div>
                    
                    {/* Subtle edge highlight */}
                    <div className="absolute top-[-1.5px] right-[-10px] left-[0px] h-[3px] bg-gradient-to-r from-white via-white/90 to-transparent shadow-[0_1px_3px_rgba(255,255,255,0.9)]"
                         style={{ transform: 'rotate(11.5deg)', transformOrigin: 'top left' }}></div>

                    {/* '義' calligraphy silhouette on bolster */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-overlay opacity-50 z-20" style={{ transform: 'translateY(10px)' }}>
                       <span className="font-jp font-bold text-[32px] text-ink" style={{ filter: 'blur(0.5px)' }}>義</span>
                    </div>
               </div>

               {/* HANDLE (Bottom) */}
               <div className="h-[180px] w-[76px] bg-gradient-to-r from-[#1C1C1E] to-[#0A0A0B] rounded-b-[38px] relative z-0 flex flex-col items-center justify-end pb-10 shadow-[inset_2px_0_3px_rgba(255,255,255,0.1),inset_-6px_0_10px_rgba(0,0,0,0.8),inset_0_-6px_12px_rgba(0,0,0,0.6),6px_0_12px_rgba(0,0,0,0.2)] border-x border-b border-[#000000] mr-[24px]">
                  
                  {/* Left soft highlight */}
                  <div className="absolute top-0 bottom-0 left-0 w-[5px] bg-gradient-to-r from-white/5 to-transparent rounded-bl-[38px] pointer-events-none"></div>

                  {/* Close Button on Handle */}
                  <button
                     onClick={() => setIsOpen(false)}
                     className="absolute top-6 left-1/2 -translate-x-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-20 border border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                  >
                     <X className="text-white/80 w-5 h-5 stroke-[1.5]" />
                  </button>
                  
                  {/* Red Seal Stamp */}
                  <div className="w-[18px] h-[18px] rounded-[2px] bg-cinnabar border border-[#8B2C2C] flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.6)] z-10 relative">
                      <span className="text-canvas font-jp font-bold text-[10px] leading-none" style={{ transform: 'scale(0.9) rotate(-90deg)' }}>義</span>
                  </div>
               </div>
             </div>
           </motion.nav>
         )}
      </AnimatePresence>

      {/* Closed State: FAB (Horizontal Handle peeking out) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ x: 100, y: "-50%", opacity: 0 }}
            animate={{ x: 0, y: "-50%", opacity: 1 }}
            exit={{ x: 100, y: "-50%", opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className={`fixed top-1/2 right-0 z-50 flex items-center drop-shadow-[-8px_12px_20px_rgba(40,30,20,0.25)] group will-change-transform ${isScrolling ? 'animate-blade-vibrate' : ''}`}
          >
             <div className="h-[72px] w-[80px] bg-gradient-to-b from-[#1C1C1E] to-[#0A0A0B] rounded-l-[36px] relative shadow-[inset_0_2px_3px_rgba(255,255,255,0.1),inset_0_-6px_10px_rgba(0,0,0,0.8),inset_4px_0_8px_rgba(0,0,0,0.4),0_4px_12px_rgba(0,0,0,0.3)] flex items-center justify-center pl-2 pr-4 border-y border-l border-[#000000] translate-x-4 group-hover:translate-x-0 transition-transform duration-300 ease-out">
                
                {/* Top soft highlight */}
                <div className="absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-b from-white/10 to-transparent rounded-tl-[36px] pointer-events-none"></div>
                
                <MenuIcon className="text-white/80 w-7 h-7 group-hover:scale-110 transition-transform relative z-10 drop-shadow-md mr-2 stroke-[1.5]" />
                
                {/* Seal Stamp cut off by screen edge */}
                <div className="absolute right-[-8px] w-[18px] h-[18px] rounded-[2px] bg-cinnabar border border-[#8B2C2C] flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.6)] z-10">
                    <span className="text-canvas font-jp font-bold text-[10px] leading-none" style={{ transform: 'scale(0.9)' }}>義</span>
                </div>
             </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

