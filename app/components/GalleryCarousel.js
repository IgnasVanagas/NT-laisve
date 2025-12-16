"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

const images = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=800&auto=format&fit=crop'
];

export default function GalleryCarousel() {
  const targetRef = useRef(null);
  const carouselRef = useRef(null);
  const [width, setWidth] = useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  useEffect(() => {
    const handleResize = () => {
      if (carouselRef.current) {
        // Added extra buffer (+ 200) to ensure it scrolls fully to the end with some breathing room
        setWidth(carouselRef.current.scrollWidth - window.innerWidth + 200);
      }
    };

    // Initial calculation
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], ["0px", `-${width}px`]);

  return (
    <div ref={targetRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex flex-col justify-center h-screen overflow-hidden bg-cream">
        <div className="max-w-7xl mx-auto px-6 w-full mb-8">
          <h3 className="text-4xl font-display text-stone-900 text-center">Galerija</h3>
        </div>
        <motion.div 
          ref={carouselRef} 
          style={{ x }} 
          className="flex gap-8 pl-[10vw] md:pl-[20vw] w-max"
        >
          {images.map((src, index) => (
            <div 
              key={index} 
              className="min-w-[80vw] md:min-w-[600px] h-[50vh] md:h-[500px] relative overflow-hidden bg-stone-200 shadow-lg"
            >
              <img 
                src={src} 
                alt={`Gallery item ${index + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
