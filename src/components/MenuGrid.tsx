
import { motion } from 'motion/react';
import { Language, MENU_ITEMS, TRANSLATIONS } from '../constants';
import { ShoppingCart } from 'lucide-react';

interface MenuGridProps {
  lang: Language;
}

export default function MenuGrid({ lang }: MenuGridProps) {
  const t = TRANSLATIONS[lang];
  const featuredItems = MENU_ITEMS.filter(item => item.featured);

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-[#502314] uppercase tracking-tight mb-2">
              {t.featuredDeals}
            </h2>
            <div className="w-24 h-2 bg-[#D62300]"></div>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
            {Object.entries(t.categories).map(([key, label]) => (
              <button 
                key={key}
                className="whitespace-nowrap px-6 py-2 rounded-full border-2 border-[#502314] font-black uppercase text-sm hover:bg-[#502314] hover:text-white transition-colors"
                id={`cat-${key}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-[#F5EBDC] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-[#D62300]/20"
              id={`item-${item.id}`}
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {item.featured && (
                  <div className="absolute top-4 left-4 bg-[#D62300] text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                    Hot Deal
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black text-[#502314] uppercase leading-tight">
                    {item.id === 1 ? t.deals.kingBox : item.id === 2 ? t.deals.bigKing : item.name}
                  </h3>
                </div>
                <p className="text-sm text-[#502314]/70 font-medium mb-6 line-clamp-2">
                   {item.id === 1 ? t.deals.kingBoxDesc : item.id === 2 ? t.deals.bigKingDesc : "Flame-grilled perfection served fresh."}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-black text-[#D62300]">{item.price}</span>
                  <button className="p-3 bg-[#502314] text-white rounded-2xl hover:bg-[#D62300] transition-colors shadow-lg">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
