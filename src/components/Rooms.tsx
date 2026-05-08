import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";

export default function Rooms() {
  const { t } = useLanguage();

  const rooms = [
    {
      id: 1,
      name: t.rooms.presidential.name,
      description: t.rooms.presidential.desc,
      price: t.rooms.presidential.price,
      image: "https://picsum.photos/seed/room1/800/600",
    },
    {
      id: 2,
      name: t.rooms.vip.name,
      description: t.rooms.vip.desc,
      price: t.rooms.vip.price,
      image: "https://picsum.photos/seed/room2/800/600",
    },
    {
      id: 3,
      name: t.rooms.business.name,
      description: t.rooms.business.desc,
      price: t.rooms.business.price,
      image: "https://picsum.photos/seed/room3/800/600",
    },
  ];

  return (
    <section id="rooms" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="text-gold text-xs uppercase tracking-widest mb-4">{t.rooms.subtitle}</p>
          <h2 className="text-4xl md:text-5xl font-serif">{t.rooms.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/80 backdrop-blur-md p-4 border-l-2 border-gold flex justify-between items-center">
                    <span className="text-xs uppercase tracking-widest text-gold">{t.rooms.book}</span>
                    <ArrowRight className="w-4 h-4 text-gold" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-serif mb-2 group-hover:text-gold transition-colors">{room.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{room.description}</p>
              <p className="text-gold font-bold tracking-wider">{room.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
