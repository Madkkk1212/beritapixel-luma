"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KONAMI_SEQUENCE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a"
];

export function KonamiCode() {
  const [sequence, setSequence] = useState<string[]>([]);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      setSequence((prev) => {
        const nextSequence = [...prev, key];
        if (nextSequence.length > KONAMI_SEQUENCE.length) {
          nextSequence.shift();
        }
        
        // Check if matched
        if (nextSequence.join(",").toLowerCase() === KONAMI_SEQUENCE.join(",").toLowerCase()) {
          if (!activated) {
            setActivated(true);
            document.body.classList.toggle("konami-theme");
          } else {
            // Disable if activated again
            setActivated(false);
            document.body.classList.remove("konami-theme");
          }
        }
        return nextSequence;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activated]);

  return (
    <AnimatePresence>
      {activated && (
        <motion.div 
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none"
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          onAnimationComplete={() => {
            // Hide notification after 3 seconds
             setTimeout(() => setActivated(false), 3000);
          }}
        >
          <div className="bg-neon-green text-primary-bg px-6 py-3 pixel-corners border-4 border-white font-pixel shadow-[0_0_20px_rgba(0,255,156,0.8)] text-sm md:text-base whitespace-nowrap">
          MODE: RETRO MATRIX DIAKTIFKAN 🎮
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
