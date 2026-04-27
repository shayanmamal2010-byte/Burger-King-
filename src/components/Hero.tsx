
import { motion } from 'motion/react';
import { Star, ChevronRight } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#F5EBDC] text-[#502314]">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF8732] transform skew-x-12 translate-x-20 hidden lg:block opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4 bg-white/50 backdrop-blur w-fit px-3 py-1 rounded-full border border-orange-200">
            <div className="flex gap-0.5 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-sm font-bold opacity-80">4.6 Stars (417+ reviews)</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight uppercase mb-6 drop-shadow-sm">
            {t.tagline}
          </h1>
          
          <p className="text-xl md:text-2xl font-medium opacity-80 mb-8 max-w-lg leading-relaxed">
            {t.subHeadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#D62300] hover:bg-[#b01d00] text-white px-8 py-4 rounded-xl font-black text-xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
              {t.orderWhatsApp}
              <ChevronRight size={24} />
            </button>
            <button className="bg-white border-2 border-[#502314] hover:bg-gray-50 text-[#502314] px-8 py-4 rounded-xl font-black text-xl transition-all">
              {t.viewMenu}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10">
             <img 
              src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1000" 
              alt="The King's Whopper"
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(214,35,0,0.3)] rounded-3xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-[#D62300] text-white p-6 rounded-2xl shadow-xl transform rotate-3 hidden sm:block">
              <span className="block text-sm font-bold uppercase opacity-80">Starting at</span>
              <span className="text-3xl font-black">6,000 IQD</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#FF8732] rounded-full blur-[80px] -z-10 opacity-30"></div>
        </motion.div>
      </div>
    </section>
  );
}
