/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LanguageProvider, useLanguage } from "./lib/LanguageContext";

function LandingPage() {
  const { t } = useLanguage();

  return (
    <main className="bg-luxury-bg text-white selection:bg-gold selection:text-black">
      <Hero />
      <Rooms />
      <div id="about" className="py-24 px-6 max-w-7xl mx-auto border-y border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/oshabout/800/800" 
              alt="About Osh Plaza" 
              className="w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold flex items-center justify-center p-8 text-black font-serif text-center leading-tight">
              {t.about.badge}
            </div>
          </div>
          <div className="space-y-8">
            <p className="text-gold text-xs uppercase tracking-widest">{t.about.subtitle}</p>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">{t.about.title}</h2>
            <p className="text-white/60 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-white/60 leading-relaxed">
              {t.about.p2}
            </p>
            <div className="pt-6">
              <button className="px-8 py-3 border border-white/20 hover:border-gold hover:text-gold transition-all uppercase tracking-widest text-[10px]">
                {t.about.readMore}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Services />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
        <Footer />

        {/* Floating WhatsApp/Telegram Widget Mobile only fallback or global */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 md:hidden">
          <a 
            href="https://wa.me/996555123456" 
            className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-transform"
          >
            <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" alt="WhatsApp" className="w-6 h-6 invert" />
          </a>
          <a 
            href="https://t.me/oshplazadeluxe" 
            className="w-12 h-12 bg-[#0088cc] rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-transform"
          >
             <img src="https://cdn-icons-png.flaticon.com/512/2111/2111646.png" alt="Telegram" className="w-6 h-6 invert" />
          </a>
        </div>
      </Router>
    </LanguageProvider>
  );
}
