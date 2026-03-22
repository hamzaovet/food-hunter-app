"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video with Frosted Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full"
        >
          <source src="/trailer.mp4" type="video/mp4" />
        </video>
        {/* Frosted Dark Overlay */}
        <div className="absolute inset-0 bg-cinema-black/70 backdrop-blur-[2px]"></div>
        {/* Subtle Dark Gradient to fade into the next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cinema-black to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 flex flex-col items-center max-w-5xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6"
        >
          اكتشف عالم المذاق الأصيل <br />
          <span className="text-brand-amber text-shadow-glow">مع رعد</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12"
        >
          تجربة سينمائية لاكتشاف أسرار وفنون الطهي والمطاعم المميزة في مصر
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-sm font-semibold tracking-widest text-brand-amber uppercase mb-2">اكتشف المزيد</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8 text-brand-amber" />
        </motion.div>
      </motion.div>
    </section>
  );
}
