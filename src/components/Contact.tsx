import { Send, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full border-l border-white/10">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-white/10 h-full" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16 relative z-10">
        <div className="flex-1">
          <p className="text-gold text-xs uppercase tracking-widest mb-4">{t.contact.subtitle}</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-8">{t.contact.title}</h2>
          <p className="text-white/50 mb-12 max-w-md">
            {t.contact.desc}
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-white/70">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-gold" />
              </div>
              <span>{t.contact.address}</span>
            </div>
            <div className="flex items-center gap-4 text-white/70">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                <Phone className="w-4 h-4 text-gold" />
              </div>
              <span>+996 (555) 123 456</span>
            </div>
            <div className="flex items-center gap-4 text-white/70">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                <Mail className="w-4 h-4 text-gold" />
              </div>
              <span>info@oshplaza.kg</span>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/996555123456"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 px-10 py-5 bg-[#25D366] text-black font-bold uppercase text-[11px] tracking-widest hover:brightness-110 transition-all rounded-sm shadow-xl shadow-[#25D366]/10"
            >
              <MessageCircle className="w-5 h-5 fill-black" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://t.me/oshplazadeluxe"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 px-10 py-5 bg-[#0088cc] text-white font-bold uppercase text-[11px] tracking-widest hover:brightness-110 transition-all rounded-sm shadow-xl shadow-[#0088cc]/10"
            >
              <Send className="w-5 h-5 fill-white" />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="flex-1 min-h-[400px] border border-white/10 glass rounded-sm overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.843666683838!2d72.7937!3d40.5333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bdad3932e67dfb%3A0x67db9f3a61f227b!2sSulayman-Too!5e0!3m2!1sen!2skg!4v1715181729000!5m2!1sen!2skg"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
