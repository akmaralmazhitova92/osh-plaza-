import { motion } from "motion/react";
import { useLanguage } from "../lib/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/oshhotel/1920/1080"
          alt="Osh Plaza Deluxe Hero"
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 pt-20">
        <div className="md:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6 inline-block border-l-2 gold-border pl-6"
          >
            <span className="gold-text text-xs uppercase tracking-[0.4em] font-medium">{t.hero.premium}</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="serif text-5xl md:text-8xl leading-[1.1] mb-8"
          >
            {t.hero.title_part1} <br />
            <span className="italic text-gold-dark/80">{t.hero.title_part2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-white/60 font-light max-w-lg mb-10 leading-relaxed"
          >
            {t.hero.desc}
          </motion.p>

          <div className="flex flex-wrap gap-6">
            <div className="glass p-6 rounded-sm flex flex-col items-center min-w-[130px] transition-transform hover:scale-105">
              <span className="serif text-3xl gold-text">5.0</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50 mt-2">{t.hero.rating}</span>
            </div>
            <div className="glass p-6 rounded-sm flex flex-col items-center min-w-[130px] transition-transform hover:scale-105">
              <span className="serif text-3xl gold-text">24/7</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50 mt-2">{t.hero.concierge}</span>
            </div>
            <div className="glass p-6 rounded-sm flex flex-col items-center min-w-[130px] transition-transform hover:scale-105">
              <span className="serif text-3xl gold-text">VIP</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50 mt-2">{t.hero.status}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 md:p-12 rounded-sm shadow-2xl relative overflow-hidden w-full max-w-md backdrop-blur-2xl"
          >
            <div className="absolute top-0 right-0 p-6 opacity-5">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="white"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
            </div>
            <h3 className="serif text-2xl mb-8 text-center tracking-tight">{t.hero.quickBook}</h3>
            <div className="space-y-6 mb-10">
              <div className="border-b border-white/10 pb-4">
                <label className="text-[10px] uppercase text-gray-500 block mb-2 tracking-widest">{t.hero.checkIn}</label>
                <input type="date" className="bg-transparent text-sm w-full outline-none" defaultValue="2024-05-10" />
              </div>
              <div className="border-b border-white/10 pb-4">
                <label className="text-[10px] uppercase text-gray-400 block mb-2 tracking-widest">{t.hero.roomType}</label>
                <select className="bg-transparent text-sm w-full outline-none cursor-pointer">
                  <option className="bg-black">Presidential Suite</option>
                  <option className="bg-black">VIP Deluxe</option>
                  <option className="bg-black">Business Executive</option>
                </select>
              </div>
            </div>
            <a href="#contact" className="w-full bg-gold text-black font-bold py-4 rounded-sm flex items-center justify-center transition-all uppercase text-[11px] tracking-[0.2em] hover:bg-white text-center">
              {t.hero.checkNow}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0 mx-auto" />
      </motion.div>
    </section>
  );
}
