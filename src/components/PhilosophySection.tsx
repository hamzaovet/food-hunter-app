"use client";

import { motion } from "framer-motion";
import { Flame, Utensils, HeartHandshake } from "lucide-react";

const principles = [
  {
    icon: Flame,
    title: "الشغف المعزز",
    description: "كل تقييم ينبع من حب حقيقي للمطبخ الشرقي والعالمي، مبني على الشفافية.",
  },
  {
    icon: Utensils,
    title: "اختبار الطعم الأصيل",
    description: "الفكرة ليست في فخامة المكان بل في جودة المكونات والروح التي يطبخ بها.",
  },
  {
    icon: HeartHandshake,
    title: "تجارب متكاملة",
    description: "نبحث عن المطاعم التي تحترم الضيف وتقدم له تجربة لا تُنسى من البداية للنهاية.",
  },
];

export default function PhilosophySection() {
  return (
    <section className="py-24 relative w-full bg-cinema-charcoal overflow-hidden border-y border-white/5">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#FFB300 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">فلسفة <span className="text-brand-amber">الصيد</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg hover:text-gray-300 transition-colors">
            ليست مجرد وجبة.. بل رحلة لاكتشاف روح المكان وسر الصنعة.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {principles.map((p, index) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="glass-panel p-8 rounded-2xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center mb-6 group-hover:bg-brand-amber/20 transition-colors border border-white/5 group-hover:border-brand-amber/50 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(255,179,0,0.3)]">
                  <Icon className="w-8 h-8 text-brand-amber" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-gray-400 text-center leading-relaxed">
                  {p.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
