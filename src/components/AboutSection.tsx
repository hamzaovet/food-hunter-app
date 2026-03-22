"use client";

import { motion } from "framer-motion";
import { User, Compass, Star } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative py-24 w-full bg-cinema-black overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-amber/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl glass-panel relative z-10 border-brand-amber/20 shadow-[0_0_40px_rgba(255,179,0,0.1)]">
              <img 
                src="/ra3d_1.png" 
                alt="رعد - من أنا" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cinema-black/80 via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative element behind image */}
            <div className="absolute -inset-4 border border-brand-amber/30 rounded-2xl -z-10 translate-x-4 translate-y-4"></div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 bg-brand-amber/10 border border-brand-amber/20 rounded-full px-4 py-2 w-max shadow-[0_0_10px_rgba(255,179,0,0.1)]">
              <User className="w-5 h-5 text-brand-amber" />
              <span className="text-brand-amber font-semibold text-sm tracking-widest leading-none mt-1">من أنا</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              رعد - صائد <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber to-brand-orange">النكهات الأصيلة</span>
            </h2>
            
            <p className="text-lg text-gray-300 leading-relaxed md:leading-loose">
              رحلتي ليست مجرد تذوق طعام، بل هي استكشاف عميق لثقافة الطهي، القصص وراء كل طبق، والشغف الذي يصنع الفارق. أبحث دائماً عن الجودة الحقيقية والتميز الذي يستحق أن يصل للجميع.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="glass-panel p-6 rounded-xl border border-white/5 border-s-2 border-s-brand-amber hover:bg-white/5 transition-colors">
                <Compass className="w-8 h-8 text-brand-amber mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">استكشاف يومي</h3>
                <p className="text-sm text-gray-400">نبحث عن الكنوز المخفية في شوارع ومطاعم مصر.</p>
              </div>
              <div className="glass-panel p-6 rounded-xl border border-white/5 border-s-2 border-s-brand-orange hover:bg-white/5 transition-colors">
                <Star className="w-8 h-8 text-brand-orange mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">تقييم صادق</h3>
                <p className="text-sm text-gray-400">مراجعات حيادية وشفافة تضع المتابع في قلب التجربة.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
