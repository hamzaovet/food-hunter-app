"use client";

import { Instagram, Facebook, Youtube } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="w-full bg-[#030303] pt-16 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-12">
          
          <div className="flex flex-col items-center md:items-start">
            <img 
              src="/logo.png" 
              alt="Food Hunter Egypt Logo" 
              className="h-20 object-contain drop-shadow-[0_0_10px_rgba(255,179,0,0.3)] mb-4" 
            />
            <p className="text-gray-400 text-sm max-w-xs text-center md:text-right">
              المنصة الرسمية لرعد - Food Hunter Egypt لاكتشاف عوالم التذوق والمطاعم الأصيلة.
            </p>
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.instagram.com/foodhunter_egypt?igsh=eWhmamJhdDYxdnB1" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-brand-amber hover:text-black hover:border-transparent transition-all hover:-translate-y-1">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/share/1B5jYoGbJE/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-brand-amber hover:text-black hover:border-transparent transition-all hover:-translate-y-1">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://youtube.com/@foodhuntereg?si=SGxFujzx7a_wvclX" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-brand-amber hover:text-black hover:border-transparent transition-all hover:-translate-y-1">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://www.tiktok.com/@foodhunteregypt?_r=1&_t=ZS-94t885V1ePH" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-brand-amber hover:text-black hover:border-transparent transition-all hover:-translate-y-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-music-2"><circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/></svg>
            </a>
          </div>

        </div>
        
        <div className="border-t border-white/5 py-8 mt-4 opacity-80 hover:opacity-100 transition-opacity flex justify-center text-center">
          <div className="text-sm text-gray-400 font-medium tracking-wide font-sans dir-ltr leading-relaxed">
            Designed by:<br />
            Hamza Abbas<br />
            01551190990
          </div>
        </div>
        
      </div>
    </footer>
  );
}
