"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function ReviewsSection() {
  return (
    <section className="relative py-24 w-full bg-cinema-black overflow-hidden">
      
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-max shadow-sm mx-auto mb-4">
            <span className="text-white font-medium text-sm tracking-wide">أبرز الآراء</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white">تجارب حقيقية, <span className="text-brand-orange">بصمة لا تنسى</span></h2>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)] md:auto-rows-[250px]">
          
          {/* Main Photo (ra3d_3.png) spans across to balance the layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 md:row-span-2 relative rounded-3xl overflow-hidden glass-panel border-white/5 group"
          >
            <img 
              src="/ra3d_3.png" 
              alt="رعد مع فريق العمل" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
              <Quote className="w-10 h-10 text-brand-amber mb-4 opacity-50" />
              <p className="text-white text-lg font-medium leading-relaxed">
                "المصداقية هي أساس عملنا. عندما ننقل تجربة، نحن ننقلها بكل تفاصيلها وروحها."
              </p>
              <span className="text-brand-amber text-sm font-bold mt-4">رعد - Food Hunter</span>
            </div>
          </motion.div>

          {/* Testimonial 1 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-7 md:row-span-1 glass-panel p-8 rounded-3xl border border-white/5 flex flex-col justify-center"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                 <svg key={i} className="w-5 h-5 text-brand-amber fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 flex-1">
              "من أفضل من يقيم المطاعم بمصداقية وشفافية. بفضله اكتشفنا أماكن لم نكن نعلم عنها شيئاً وتجربتنا فيها كانت ممتازة. رعد هو مرجعنا الأول."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-amber/20 flex items-center justify-center border border-brand-amber/30 text-brand-amber font-bold">M</div>
              <div>
                <h4 className="text-white font-medium">محمد علي</h4>
                <p className="text-xs text-gray-500">متابع وزبون دائم</p>
              </div>
            </div>
          </motion.div>

          {/* Testimonial 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-7 md:row-span-1 glass-panel p-8 rounded-3xl border border-white/5 flex flex-col justify-center bg-gradient-to-br from-[#121212] to-black"
          >
           <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                 <svg key={i} className="w-5 h-5 text-brand-amber fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 flex-1">
              "احترافية عالية في تصوير ووصف الأكل. التقييم دائماً في محله وبدون مجاملات. شكراً رعد على تغطياتك الرائعة."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center border border-brand-orange/30 text-brand-orange font-bold">A</div>
              <div>
                <h4 className="text-white font-medium">أحمد حسين</h4>
                <p className="text-xs text-gray-500">محب للطعام</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
