"use client";
import { motion } from "framer-motion";

export default function ConstructionTimeline() {
  return (
    <section className="py-32 bg-[#2C241F] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display mb-32 text-center"
        >
          Statybų eiga
        </motion.h2>
        
        <div className="relative py-20">
          {/* Progress Bar Container */}
          <div className="absolute top-1/2 left-[8.33%] right-[8.33%] h-2 -translate-y-1/2 hidden md:block">
            {/* Background Line */}
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            
            {/* Animated Progress Line */}
            <motion.div 
              initial={{ width: "0%" }}
              whileInView={{ width: "20%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-y-0 left-0 bg-primary rounded-full" 
            >
               {/* End Dot for Progress Bar */}
               <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-primary rounded-full border-2 border-[#2C241F] shadow-[0_0_0_2px_rgba(177,51,13,0.5)]" />
            </motion.div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-6">
            
            {/* Item 1: Start (Text Top) */}
            <div className="flex flex-col items-center justify-center relative group md:h-64">
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="md:absolute md:bottom-1/2 md:mb-8 text-center mb-8 md:left-0 md:right-0"
               >
                 <h3 className="text-4xl font-display mb-2">2025 Q4</h3>
                 <p className="text-stone-400 text-sm uppercase tracking-wider">Statybų pradžia</p>
               </motion.div>
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
            </div>

            {/* Item 2: Sklypo formavimo darbai (Bubble Bottom) */}
            <div className="flex flex-col items-center justify-center relative md:h-64">
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
               <motion.div
                 initial={{ opacity: 0, y: -20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.4 }}
                 className="md:absolute md:top-1/2 md:mt-8 mt-8 md:left-0 md:right-0 flex justify-center"
               >
                 <div className="bg-white text-stone-900 px-4 py-2 rounded-xl relative shadow-lg text-center min-w-[140px]">
                   <span className="text-xs font-medium leading-tight block">Sklypo formavimo<br/>darbai</span>
                   <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                 </div>
               </motion.div>
            </div>

            {/* Item 3: Mūro darbai (Bubble Top) */}
            <div className="flex flex-col items-center justify-center relative md:h-64">
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.6 }}
                 className="md:absolute md:bottom-1/2 md:mb-8 mb-8 md:left-0 md:right-0 flex justify-center"
               >
                 <div className="bg-white text-stone-900 px-4 py-2 rounded-xl relative shadow-lg text-center min-w-[120px]">
                   <span className="text-xs font-medium">Mūro darbai</span>
                   <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                 </div>
               </motion.div>
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
            </div>

            {/* Item 4: Stogas (Bubble Bottom) */}
            <div className="flex flex-col items-center justify-center relative md:h-64">
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
               <motion.div
                 initial={{ opacity: 0, y: -20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.8 }}
                 className="md:absolute md:top-1/2 md:mt-8 mt-8 md:left-0 md:right-0 flex justify-center"
               >
                 <div className="bg-white text-stone-900 px-4 py-2 rounded-xl relative shadow-lg text-center min-w-[100px]">
                   <span className="text-xs font-medium">Stogas</span>
                   <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                 </div>
               </motion.div>
            </div>

            {/* Item 5: Fasado darbai (Bubble Top) */}
            <div className="flex flex-col items-center justify-center relative md:h-64">
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 1.0 }}
                 className="md:absolute md:bottom-1/2 md:mb-8 mb-8 md:left-0 md:right-0 flex justify-center"
               >
                 <div className="bg-white text-stone-900 px-4 py-2 rounded-xl relative shadow-lg text-center min-w-[120px]">
                   <span className="text-xs font-medium">Fasado darbai</span>
                   <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                 </div>
               </motion.div>
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
            </div>

            {/* Item 6: End (Text Bottom) */}
            <div className="flex flex-col items-center justify-center relative md:h-64">
               {/* Dot */}
               <div className="w-3 h-3 bg-white rounded-full relative z-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
               <motion.div
                 initial={{ opacity: 0, y: -20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 1.2 }}
                 className="md:absolute md:top-1/2 md:mt-8 text-center mt-8 md:left-0 md:right-0"
               >
                 <h3 className="text-4xl font-display mb-2">2027 Q2</h3>
                 <p className="text-stone-400 text-sm uppercase tracking-wider">Statybų pabaiga</p>
               </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
