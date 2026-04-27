
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Globe, Phone, MapPin } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const t = TRANSLATIONS[lang];

  return (
    <nav className="sticky top-0 z-50 bg-[#502314] text-white py-4 px-6 shadow-xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="bg-[#D62300] p-1.5 rounded-full">
            <div className="w-8 h-8 rounded-full bg-[#FF8732] flex items-center justify-center font-bold text-lg text-white">
              BK
            </div>
          </div>
          <span className="font-black text-xl tracking-tighter uppercase hidden sm:block">
            {t.brand}
          </span>
        </motion.div>

        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div className="flex bg-[#3D1A0F] rounded-full p-1 border border-[#6B4436]">
            {(['ku', 'ar', 'en'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  lang === l 
                    ? 'bg-[#FF8732] text-[#502314] shadow-md' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=36.1911,44.0091" 
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-[#6B4436] rounded-full transition-colors hidden md:flex items-center gap-2"
            title="Directions"
          >
            <MapPin size={20} />
            <span className="text-sm font-medium">{t.location}</span>
          </a>

          <a 
            href="https://wa.me/9647511100555"
            className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-transform active:scale-95"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">{t.orderWhatsApp}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
