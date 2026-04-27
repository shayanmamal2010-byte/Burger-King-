
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface SocialProofProps {
  lang: Language;
}

export default function SocialProof({ lang }: SocialProofProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-24 bg-[#502314] text-white overflow-hidden relative">
      {/* Decorative fire accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D62300] rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black uppercase text-center mb-16 tracking-tight"
        >
          {t.socialProofTitle}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 w-full">
          {t.reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#3D1A0F] p-8 rounded-3xl border border-[#D62300]/20 relative group hover:bg-[#D62300]/10 transition-colors"
            >
              <Quote className="text-[#D62300] mb-6" size={40} />
              <p className="text-xl font-medium leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              <div className="mt-4">
                <span className="font-black text-[#FF8732] uppercase">{review.name}</span>
                <span className="block text-xs uppercase opacity-40 mt-1">Verified Customer</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
