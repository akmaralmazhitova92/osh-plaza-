import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { Language } from "../lib/translations";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.rooms, href: "#rooms" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.contact, href: "#contact" },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'ky', label: 'KG' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 md:px-12 h-24 flex items-center justify-between">
        <Link to="/" className="flex flex-col group">
          <span className="serif text-3xl font-bold tracking-tighter transition-all group-hover:tracking-tight">
            OSH <span className="gold-text">PLAZA</span>
          </span>
          <span className="text-[10px] tracking-[0.4em] uppercase opacity-50 font-light">Deluxe • Kyrgyzstan</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-light text-white/60 hover:text-gold transition-all"
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-4 w-[1px] bg-white/10 mx-2" />
          
          {/* Language Switcher */}
          <div className="flex gap-3">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`text-[10px] font-bold tracking-widest px-2 py-1 transition-all ${
                  lang === l.code ? 'text-gold border-b border-gold' : 'text-white/30 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/10 mx-2" />
          <div className="vip-badge hidden lg:block">{t.nav.vip}</div>
        </div>

        {/* Call to Action */}
        <div className="hidden md:block">
          <a href="#contact" className="px-8 py-3 bg-white/5 border border-gold/30 text-gold text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-gold hover:text-black transition-all rounded-sm backdrop-blur-md">
            {t.nav.book}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)} id="mobile-menu-btn">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 left-0 right-0 bg-luxury-bg border-b border-white/10 md:hidden p-8 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-serif text-white hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex gap-4 border-t border-white/5 pt-6">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  setIsOpen(false);
                }}
                className={`text-xs font-bold tracking-widest px-4 py-2 border ${
                  lang === l.code ? 'border-gold text-gold' : 'border-white/10 text-white/40'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <a href="#contact" onClick={() => setIsOpen(false)} className="w-full py-4 bg-white/5 border border-gold text-gold text-[10px] uppercase tracking-[0.25em] font-bold text-center">
            {t.nav.book}
          </a>
        </motion.div>
      )}
    </nav>
  );
}
