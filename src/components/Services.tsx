import { Utensils, Wifi, Car, Shield, Coffee, Tv } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: <Utensils />, title: t.services.restaurant, desc: t.services.restDesc },
    { icon: <Wifi />, title: t.services.wifi, desc: t.services.wifiDesc },
    { icon: <Car />, title: t.services.transfer, desc: t.services.transDesc },
    { icon: <Shield />, title: t.services.security, desc: t.services.secDesc },
    { icon: <Coffee />, title: t.services.breakfast, desc: t.services.breakDesc },
    { icon: <Tv />, title: t.services.business, desc: t.services.busDesc },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gold text-xs uppercase tracking-widest mb-4">{t.services.subtitle}</p>
        <h2 className="text-4xl md:text-5xl font-serif mb-16 underline decoration-gold/30 underline-offset-8">{t.services.title}</h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
          {services.map((service, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-6 group-hover:border-gold group-hover:text-gold transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-serif mb-2">{service.title}</h3>
              <p className="text-white/40 text-sm max-w-[200px]">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
