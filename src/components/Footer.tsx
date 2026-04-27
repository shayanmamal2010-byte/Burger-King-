
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#502314] text-white pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-[#D62300] p-1.5 rounded-full">
                <div className="w-8 h-8 rounded-full bg-[#FF8732] flex items-center justify-center font-bold text-lg text-white">
                  BK
                </div>
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase">
                {t.brand}
              </span>
            </div>
            <p className="text-gray-400 font-medium mb-8 leading-relaxed max-w-xs">
              Bringing the world's favorite flame-grilled taste to the heart of Erbil. Freshly prepared, every single time.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-[#6B4436] flex items-center justify-center hover:bg-[#D62300] transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black uppercase mb-8 italic">Contact</h4>
            <div className="space-y-6">
              <a href="https://wa.me/9647511100555" className="flex items-start gap-4 hover:text-[#FF8732] group transition-colors">
                <Phone className="text-[#D62300] group-hover:scale-110 transition-transform" />
                <div>
                  <span className="block font-bold">Phone / WhatsApp</span>
                  <span className="text-gray-400 text-sm font-medium">+964 751 110 0555</span>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <MapPin className="text-[#D62300]" />
                <div>
                  <span className="block font-bold">Address</span>
                  <span className="text-gray-400 text-sm font-medium">{t.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black uppercase mb-8 italic">Opening Hours</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-[#6B4436] pb-2">
                <span className="text-gray-400 text-sm font-bold uppercase">Sun - Thu</span>
                <span className="font-bold">10:00 - 01:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#6B4436] pb-2">
                <span className="text-gray-400 text-sm font-bold uppercase">Fri - Sat</span>
                <span className="font-bold">10:00 - 02:00</span>
              </div>
              <div className="flex items-center gap-2 mt-4 text-[#25D366]">
                <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
                <span className="text-xs font-black uppercase tracking-widest">{t.openNow}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black uppercase mb-8 italic">Links</h4>
            <ul className="space-y-4">
              {['Home', 'Menu', 'Deals', 'Locations', 'Career'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D62300] scale-0 group-hover:scale-100 transition-transform"></div>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-top border-[#6B4436] text-center text-gray-500 text-xs font-bold uppercase tracking-widest">
          © 2026 Burger King Iraq. All rights reserved. Locally operated in Erbil.
        </div>
      </div>
    </footer>
  );
}
