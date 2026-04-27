
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Moon, Clock } from 'lucide-react';
import { Language, TRANSLATIONS } from '../constants';

interface LateNightTimerProps {
  lang: Language;
}

export default function LateNightTimer({ lang }: LateNightTimerProps) {
  const t = TRANSLATIONS[lang];
  const [timeLeft, setTimeLeft] = useState("");
  const [isLateNight, setIsLateNight] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const day = now.getDay(); // 0 is Sun, 5 is Fri, 6 is Sat
      
      const isWeekend = (day === 5 || day === 6);
      const closeHour = isWeekend ? 2 : 1;

      // Late night logic: 10 PM (22) to closeHour
      const isWindow = (hours >= 22 || hours < closeHour);
      setIsLateNight(isWindow);

      if (isWindow) {
        // Calculate time until closeHour
        let target = new Date();
        if (hours >= 22) {
          target.setDate(target.getDate() + 1);
        }
        target.setHours(closeHour, 0, 0, 0);

        const diff = target.getTime() - now.getTime();
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);

        setTimeLeft(`${h}h ${m}m ${s}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isLateNight) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#D62300] text-white py-6 px-4"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-black/20 rounded-full animate-pulse">
            <Moon size={24} fill="#fff" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight italic">
            {t.lateNightTitle}
          </h3>
        </div>
        
        <div className="flex items-center gap-3 bg-black/20 px-6 py-2 rounded-full border border-white/20">
          <Clock size={20} />
          <span className="text-2xl font-mono font-bold">{timeLeft}</span>
          <span className="text-xs uppercase font-bold opacity-80">{t.countdownSuffix}</span>
        </div>
      </div>
    </motion.div>
  );
}
