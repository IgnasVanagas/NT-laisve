"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Kokia yra projekto energinė klasė?",
    answer: "Pastatas atitinka A++ energinio naudingumo klasę, užtikrinančią mažas eksploatacines išlaidas ir tvarumą."
  },
  {
    question: "Ar yra numatytos parkavimo vietos?",
    answer: "Taip, projekte numatyta požeminė automobilių stovėjimo aikštelė su galimybe įsirengti elektromobilių įkrovimo stoteles."
  },
  {
    question: "Kada planuojama statybų pabaiga?",
    answer: "Statybas planuojama užbaigti 2027 metų II ketvirtį."
  },
  {
    question: "Ar butai parduodami su pilna apdaila?",
    answer: "Butai parduodami su daline apdaila, tačiau galime pasiūlyti ir pilnos apdailos įrengimo paslaugą pagal individualų projektą."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-display mb-16 text-center text-stone-900">Dažniausiai užduodami klausimai</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border-b border-stone-300 last:border-0"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-xl font-display text-stone-800 group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <span className={`ml-4 text-2xl text-primary transition-transform duration-300 ${activeIndex === index ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-stone-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
