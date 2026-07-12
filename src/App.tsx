/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from 'react';
import KnifeNavbar from './components/KnifeNavbar';
import HeroSequence from './components/HeroSequence';
import RealLanterns from './components/RealLanterns';
import ShawarmaShowcase from './components/ShawarmaShowcase';
import ShawarmaTransition from './components/ShawarmaTransition';
import ProductCanvas from './components/ProductCanvas';
import PopcornOverlay from './components/PopcornOverlay';
import IceCreamOverlay from './components/IceCreamOverlay';
import MasaOverlay from './components/MasaOverlay';
import CategoryCarousel from './components/CategoryCarousel';
import LanguageToggle from './components/LanguageToggle';
import { useLanguage } from './context/LanguageContext';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState('shawarma'); // 'shawarma' or 'popcorn'
  const { t } = useLanguage();

  const duckItems = [
    { id: 'shawarma', name: 'Peking Duck', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/shawarma/shawarma_181.jpg' },
    { id: 'duckRice', name: 'Roasted Herbal Duck Rice', available: false },
    { id: 'drumstickDuckRice', name: 'Roasted Herbal Drumstick Duck Rice', available: false },
    { id: 'duckNoodles', name: 'Roasted Herbal Duck Noodles', available: false },
    { id: 'drumstickDuckNoodles', name: 'Roasted Herbal Drumstick Duck Noodles', available: false },
    { id: 'duck', name: 'Roasted Herbal Duck', available: false }
  ];

  const chickenItems = [
    { id: 'phoenixChickenRice', name: 'Golden Phoenix Chicken Rice', available: false },
    { id: 'ancientChickenRice', name: 'Ancient Roasted Chicken Rice', available: false },
    { id: 'ancientChicken', name: 'Ancient Roasted Chicken', available: false }
  ];

  const noodlesItems = [
    { id: 'flamedNoodles', name: 'Peach Garden Flamed Noodles', available: false },
    { id: 'duckEggRiverNoodles', name: 'Duck Egg River Noodles', available: false },
    { id: 'curryStreamNoodles', name: 'Curry Stream Noodles', available: false },
    { id: 'warriorNoodles', name: 'Warrior Noodles', available: false }
  ];

  const sidesDessertsItems = [
    { id: 'masa', name: 'Golden Masa', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/masa/masa_101.jpg' },
    { id: 'popcorn', name: 'Caramel Popcorn', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/popcorn/popcorn_101.jpg' },
    { id: 'appleSoup', name: 'Stewed Apple Essence Soup', available: false },
    { id: 'garlicVeg', name: 'Garlic Oil Vegetables', available: false },
    { id: 'fragrantRice', name: 'Fragrant Rice', available: false },
    { id: 'braisedEgg', name: 'Braised Egg', available: false },
    { id: 'celestialBun', name: 'Celestial Bun', available: false },
    { id: 'phoenixClouds', name: 'Phoenix Among The Clouds', available: false },
    { id: 'jadeFeathers', name: 'Jade Feathers', available: false },
    { id: 'crimsonFeathers', name: 'Crimson Feathers', available: false },
    { id: 'mrRobert', name: 'Mr. Robert', available: false },
    { id: 'jiangGong', name: 'Jiang Gong', available: false },
    { id: 'luckyStar', name: 'Lucky Star', available: false },
    { id: 'lemongrassMist', name: 'Lemongrass Pandan Mist', available: false },
    { id: 'iLoveYou', name: 'I Love You', available: false },
    { id: 'icecream', name: 'Artisan Ice Cream', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/icecream/icecream_080.jpg' }
  ];

  const drinksItems = [
    { id: 'chineseTea', name: 'Chinese Tea', available: false },
    { id: 'teh', name: 'Teh', available: false },
    { id: 'teho', name: 'Teh O\'', available: false },
    { id: 'tehc', name: 'Teh C\'', available: false },
    { id: 'tehTarik', name: 'Teh Tarik', available: false },
    { id: 'kopi', name: 'Kopi', available: false },
    { id: 'kopio', name: 'Kopi O\'', available: false },
    { id: 'kopic', name: 'Kopi C\'', available: false },
    { id: 'milo', name: 'Milo', available: false },
    { id: 'lemon', name: 'Lemon', available: false },
    { id: 'lemonTea', name: 'Lemon Tea', available: false },
    { id: 'honeyLemon', name: 'Honey Lemon', available: false },
    { id: 'softDrinks', name: 'Soft Drinks', available: false },
    { id: 'loHanGuo', name: 'Lo Han Guo', available: false },
    { id: 'sagoMilkTea', name: 'Signature Sago Milk Tea', available: false },
    { id: 'roseSagoMilkTea', name: 'Rose Blossom Sago Milk Tea', available: false }
  ];

  const appRef = useRef<HTMLDivElement>(null);
  const discoverRef = useRef<HTMLElement>(null);
  const duckRef = useRef<HTMLElement>(null);
  const chickenRef = useRef<HTMLElement>(null);
  const noodlesRef = useRef<HTMLElement>(null);
  const sidesRef = useRef<HTMLElement>(null);
  const drinksRef = useRef<HTMLElement>(null);
  
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  
  const initialMountRef = useRef(true);

  useEffect(() => {
    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }

    let containerId = '';
    if (['shawarma'].includes(activeProduct)) containerId = 'duck-viewer';
    else if (['masa', 'popcorn'].includes(activeProduct)) containerId = 'sides-viewer';
    else if (['icecream'].includes(activeProduct)) containerId = 'sides-viewer';

    if (containerId) {
      // Use setTimeout to ensure DOM updates (Canvas unmount/remount) have occurred
      setTimeout(() => {
        const element = document.getElementById(containerId);
        if (element) {
          const topPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: topPosition,
            behavior: 'auto' // Instant jump to avoid scrub artifacts
          });
          ScrollTrigger.refresh();
        }
      }, 50);
    }
  }, [activeProduct]);

  useEffect(() => {
    let targetRef = null;
    switch (activeCategory) {
      case 'All':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'Roasted Herbal Duck':
        targetRef = duckRef.current;
        break;
      case 'Chicken':
        targetRef = chickenRef.current;
        break;
      case 'Noodles':
        targetRef = noodlesRef.current;
        break;
      case 'Sides & Desserts':
        targetRef = sidesRef.current;
        break;
      case 'Drinks':
        targetRef = drinksRef.current;
        break;
    }

    if (targetRef) {
      gsap.to(window, { duration: 1.5, scrollTo: targetRef, ease: 'power3.inOut' });
    }
  }, [activeCategory]);

  useGSAP(() => {
    // Heading subtle parallax
    gsap.fromTo(headingRef.current, 
      { y: 30 },
      {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: discoverRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    // Paragraph slightly stronger parallax for depth
    gsap.fromTo(textRef.current,
      { y: 60 },
      {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: discoverRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    // Cinematic fade-in effect
    const fadeElements = gsap.utils.toArray('.fade-in-element') as HTMLElement[];
    fadeElements.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, { scope: appRef });

  return (
    <div ref={appRef} className="min-h-screen bg-canvas font-sans text-ink">
      <LanguageToggle />
      <KnifeNavbar 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory} 
        activeProduct={activeProduct}
        setActiveProduct={setActiveProduct}
      />
      
      <HeroSequence />
      
      {/* 1. Discover The Taste comes right after Hero */}
      <section ref={discoverRef} className="relative w-full bg-canvas overflow-hidden">
        <RealLanterns />
        <main className="py-48 px-8 max-w-5xl mx-auto flex flex-col items-center text-center relative z-20">
          <h2 ref={headingRef} className="text-4xl md:text-5xl font-serif font-bold text-ink mb-6 tracking-tight fade-in-element opacity-0">
            {t('discoverTitle')}
          </h2>
          <p ref={textRef} className="text-lg md:text-xl text-ink/80 font-light max-w-2xl leading-relaxed fade-in-element opacity-0">
            {t('discoverText')}
          </p>
        </main>
      </section>

      {/* Duck Section */}
      <section ref={duckRef} className="w-full bg-canvas" id="duck-viewer">
        <div id="shawarma">
          {activeProduct === 'shawarma' ? (
            <div key="shawarma-view">
              <ShawarmaTransition />
              <ShawarmaShowcase />
            </div>
          ) : (
            <CategoryCarousel title={t('catDuck')} items={duckItems} activeProduct={activeProduct} setActiveProduct={setActiveProduct} />
          )}
        </div>
      </section>

      {/* Chicken Section */}
      <section ref={chickenRef} className="w-full bg-canvas" id="chicken-viewer">
        <CategoryCarousel title={t('catChicken')} items={chickenItems} activeProduct={activeProduct} setActiveProduct={setActiveProduct} />
      </section>

      {/* Noodles Section */}
      <section ref={noodlesRef} className="w-full bg-canvas" id="noodles-viewer">
        <CategoryCarousel title={t('catNoodles')} items={noodlesItems} activeProduct={activeProduct} setActiveProduct={setActiveProduct} />
      </section>

      {/* Sides & Desserts Section */}
      <section ref={sidesRef} className="w-full bg-canvas" id="sides-viewer">
        {activeProduct === 'masa' ? (
           <div key="masa-view">
              <ProductCanvas
                fullPathBase="/masa/masa_"
                frameCount={101}
                containerHeight="400vh"
                sequenceDuration={100}
              >
                <MasaOverlay />
              </ProductCanvas>
           </div>
        ) : activeProduct === 'popcorn' ? (
           <div key="popcorn-view">
              <ProductCanvas
                fullPathBase="/popcorn/popcorn_"
                frameCount={101}
                containerHeight="400vh"
                sequenceDuration={100}
              >
                <PopcornOverlay />
              </ProductCanvas>
           </div>
        ) : activeProduct === 'icecream' ? (
           <div key="icecream-view">
              <ProductCanvas
                fullPathBase="/icecream/icecream_"
                frameCount={80}
                containerHeight="400vh"
                sequenceDuration={100}
              >
                <IceCreamOverlay />
              </ProductCanvas>
           </div>
        ) : (
          <CategoryCarousel title={t('catSidesDesserts')} items={sidesDessertsItems} activeProduct={activeProduct} setActiveProduct={setActiveProduct} />
        )}
      </section>

      {/* Drinks Section */}
      <section ref={drinksRef} className="w-full bg-canvas" id="drinks-viewer">
        <CategoryCarousel title={t('catDrinks')} items={drinksItems} activeProduct={activeProduct} setActiveProduct={setActiveProduct} />
      </section>
    </div>
  );
}
