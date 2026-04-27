
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface StickyFooterProps {
  lang: Language;
}

export default function StickyFooter({ lang }: StickyFooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex bg-[#502314] text-white h-20 shadow-[0_-10px_20px_rgba(0,0,0,0.2)]">
      <a 
        href="tel:+9647511100555" 
        className="flex-1 flex flex-col items-center justify-center gap-1 border-r border-[#6B4436] active:bg-[#6B4436]"
      >
        <Phone size={24} />
        <span className="text-[10px] font-bold uppercase tracking-wider italic">Call Us</span>
      </a>
      
      <a 
        href="https://wa.me/9647511100555" 
        className="flex-[2] flex flex-col items-center justify-center gap-1 bg-[#25D366] text-white active:bg-[#20ba5a]"
      >
        <MessageCircle size={32} />
        <span className="text-sm font-black uppercase tracking-wider">{t.orderWhatsApp}</span>
      </a>

      <a 
        href="https://www.google.com/maps/dir/?api=1&destination=36.1911,44.0091" 
        className="flex-1 flex flex-col items-center justify-center gap-1 border-l border-[#6B4436] active:bg-[#6B4436]"
      >
        <MapPin size={24} />
        <span className="text-[10px] font-bold uppercase tracking-wider italic">Visit</span>
      </a>
    </div>
  );
}
