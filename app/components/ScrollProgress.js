"use client";

import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollProgress() {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Use a motion value for height to allow manual override during drag
  const height = useMotionValue("0%");
  
  // Sync height with scroll when not dragging
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDragging) {
      height.set(`${latest * 100}%`);
    }
  });

  const handleScroll = (clientY) => {
    if (!containerRef.current) return;
    const { top, height: containerHeight } = containerRef.current.getBoundingClientRect();
    // Clamp progress between 0 and 1
    const progress = Math.max(0, Math.min(1, (clientY - top) / containerHeight));
    
    // Update visual immediately
    height.set(`${progress * 100}%`);
    
    const targetScroll = progress * (document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: targetScroll, behavior: 'auto' });
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    handleScroll(e.clientY);
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (isDragging) {
        e.preventDefault();
        handleScroll(e.clientY);
      }
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      onPointerDown={handlePointerDown}
      className="fixed top-0 right-0 bottom-0 w-4 z-[9000] flex flex-col justify-start cursor-pointer group select-none touch-none"
    >
       {/* Track */}
       <div className="absolute inset-0 bg-stone-200/0 hover:bg-stone-200/20 transition-colors duration-300 pointer-events-none" />

       {/* The Liquid Fill - Anchored to top, fills down */}
       <motion.div
         className="w-1.5 mx-auto bg-primary origin-top rounded-b-full relative pointer-events-none"
         style={{ height }}
       >
          {/* Handle visual at the bottom of the liquid */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-white/40 rounded-full" />
       </motion.div>
    </div>
  );
}
