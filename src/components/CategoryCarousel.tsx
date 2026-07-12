import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

interface CarouselItem {
  id: string;
  name: string;
  available: boolean;
  image?: string;
}

interface CategoryCarouselProps {
  title: string;
  items: CarouselItem[];
  activeProduct: string;
  setActiveProduct: (id: string) => void;
}

export default function CategoryCarousel({ title, items, activeProduct, setActiveProduct }: CategoryCarouselProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-[50vh] py-24 flex flex-col items-center justify-center border-t border-[#e8e6df] overflow-hidden">
      <h2 className="text-[#a69382] font-serif text-2xl tracking-widest uppercase mb-12 opacity-80">{title}</h2>
      
      <div className="flex gap-8 overflow-x-auto px-8 w-full max-w-6xl no-scrollbar snap-x snap-mandatory py-4">
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => {
              if (item.available) {
                setActiveProduct(item.id);
              }
            }}
            className={`relative flex-none w-72 h-96 rounded-2xl overflow-hidden cursor-pointer snap-center group border border-[#e8e6df]/50 bg-stone-100/50 shadow-sm transition-all duration-700 ${item.available ? 'hover:shadow-xl hover:-translate-y-2 hover:bg-[#f5f4ef]' : 'opacity-60 cursor-not-allowed'}`}
          >
            {/* Shimmer effect on hover for available items */}
            {item.available && (
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 translate-x-[-150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_ease-in-out_infinite] z-10" />
            )}

            {/* Background image if available */}
            {item.image && (
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-40 mix-blend-multiply filter grayscale group-hover:grayscale-0 group-hover:opacity-70" style={{ backgroundImage: `url(${item.image})` }} />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-80" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end h-full z-20">
              <h3 className={`text-3xl font-serif tracking-tight text-white mb-2 transition-transform duration-500 ${item.available ? 'group-hover:translate-x-2' : ''}`}>
                {t(item.id) || item.name}
              </h3>
              <p className="text-stone-300 font-light text-sm tracking-widest uppercase">
                {item.available ? 'Available Now' : 'Coming Soon'}
              </p>
            </div>
            
            {!item.available && (
               <div className="absolute top-6 right-6 bg-stone-800/80 backdrop-blur-md px-3 py-1 rounded-full text-stone-300 text-xs font-medium tracking-wider uppercase z-20">
                 Soon
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
