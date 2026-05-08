import { Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-serif tracking-widest text-gold text-center md:text-left">
            OSH PLAZA <span className="text-white/50 text-xs italic">DELUXE</span>
          </div>

          <div className="flex gap-8 text-white/40 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-gold transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-gold transition-colors">{t.footer.terms}</a>
            <a href="#" className="hover:text-gold transition-colors">{t.footer.help}</a>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-[10px] text-white/20 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} OSH PLAZA DELUXE. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
