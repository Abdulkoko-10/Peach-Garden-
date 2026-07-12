import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh' | 'ms';

interface Translations {
  [key: string]: {
    en: string;
    zh: string;
    ms: string;
  };
}

export const translations: Translations = {
  // Hero
  heroSubtitle: {
    en: 'Culinary precision meets natural ingredients. Experience our curated selection of artisanal dishes.',
    zh: '烹饪精度与天然原料的结合。体验我们精选的手工菜肴。',
    ms: 'Ketepatan kulinari bertemu ramuan semula jadi. Alami pilihan hidangan artisan kami yang disusun rapi.',
  },
  heroPhase2: {
    en: 'Immersed in Flavor',
    zh: '沉浸在风味中',
    ms: 'Tenggelam dalam Rasa',
  },
  heroPhase3Title: {
    en: 'Artisanal Mastery',
    zh: '手工精通',
    ms: 'Penguasaan Artisan',
  },
  heroPhase3Desc: {
    en: 'Down to the last grain.',
    zh: '直到最后一粒。',
    ms: 'Sehingga ke butiran terakhir.',
  },
  heroPhase4: {
    en: 'Savor the Extraordinary',
    zh: '品味非凡',
    ms: 'Nikmati Luar Biasa',
  },
  viewMenu: {
    en: 'View Menu',
    zh: '查看菜单',
    ms: 'Lihat Menu',
  },
  
  // Discover
  discoverTitle: {
    en: 'Discover the Taste',
    zh: '发现味道',
    ms: 'Temui Rasa',
  },
  discoverText: {
    en: 'Where passion meets precision in every bite. Our culinary journey is crafted to elevate your senses and bring the authentic taste of tradition to your table.',
    zh: '在每一口中热情与精确相遇。我们的烹饪之旅旨在提升您的感官，并将传统的真实味道带到您的餐桌。',
    ms: 'Di mana minat bertemu ketepatan dalam setiap gigitan. Perjalanan kulinari kami direka untuk meningkatkan deria anda dan membawa rasa tradisi yang asli ke meja anda.',
  },
  
  // Categories (Navbar & Sections)  
  catDuck: { en: 'Roasted Herbal Duck', zh: '药材烤鸭', ms: 'Itik Panggang Herba' },
  duck: { en: 'Roasted Herbal Duck', zh: '药材烤鸭', ms: 'Itik Panggang Herba' },
  ancientChicken: { en: 'Ancient Roasted Chicken', zh: '古法烤鸡', ms: 'Ayam Panggang Purba' },
  celestialBun: { en: 'Celestial Bun', zh: '天界包子', ms: 'Sanggul Syurgawi' },
  catChicken: { en: 'Chicken', zh: '鸡肉', ms: 'Ayam' },
  catNoodles: { en: 'Noodles', zh: '面条', ms: 'Mi' },
  catSidesDesserts: { en: 'Sides & Desserts', zh: '配菜和甜点', ms: 'Sampingan & Pencuci Mulut' },
  catDrinks: { en: 'Drinks', zh: '饮料', ms: 'Minuman' },
  catAll: {
    en: 'All',
    zh: '全部',
    ms: 'Semua',
  },

  phoenixChicken: {
    en: 'Golden Phoenix Chicken',
    zh: '金凤凰鸡',
    ms: 'Ayam Phoenix Emas',
  },
  
  // Showcase
  showcaseText1Title: {
    en: 'Perfectly Sliced',
    zh: '完美切片',
    ms: 'Dihiris Sempurna',
  },
  showcaseText1Desc: {
    en: 'Slow-roasted and carved with precision for maximum flavor.',
    zh: '慢烤并精确雕刻，以达到最大风味。',
    ms: 'Panggang perlahan dan diukir dengan tepat untuk rasa maksimum.',
  },
  showcaseText2Title: {
    en: 'Crispy and Succulent',
    zh: '酥脆多汁',
    ms: 'Rangup dan Berair',
  },
  signatureShawarma: {
    en: 'Golden Phoenix Chicken',
    zh: '金凤凰鸡',
    ms: 'Ayam Phoenix Emas',
  },
  extraSausage: {
    en: 'Extra Pancakes',
    zh: '加煎饼',
    ms: 'Lempeng Tambahan',
  },
  doubleCheese: {
    en: 'Extra Hoisin Sauce',
    zh: '加海鲜酱',
    ms: 'Sos Hoisin Tambahan',
  },
  extraGarlic: {
    en: 'Extra Creamy Plum Sauce',
    zh: '加梅子酱',
    ms: 'Sos Plum Tambahan',
  },
  addToOrder: {
    en: 'Add to Order',
    zh: '添加到订单',
    ms: 'Tambah Pesanan',
  },
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');

  const t = (key: string) => {
    if (!translations[key]) return key;
    return translations[key][lang] || translations[key]['en'];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
