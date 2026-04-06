"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
      transition={{ 
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
    >
      {/* Glitch Overlay Effect during enter */}
      <motion.div 
        className="fixed inset-0 bg-neon-green/10 z-[100] pointer-events-none mix-blend-screen"
        initial={{ opacity: 0.5, clipPath: "polygon(0 0, 100% 0, 100% 5%, 0 5%)" }}
        animate={{ 
          opacity: 0,
          clipPath: [
            "polygon(0 0, 100% 0, 100% 5%, 0 5%)",
            "polygon(0 20%, 100% 20%, 100% 25%, 0 25%)",
            "polygon(0 40%, 100% 40%, 100% 45%, 0 45%)",
            "polygon(0 80%, 100% 80%, 100% 85%, 0 85%)",
            "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)"
          ] 
        }}
        transition={{ duration: 0.5, ease: "linear" }}
      />
      {children}
    </motion.div>
  );
}
