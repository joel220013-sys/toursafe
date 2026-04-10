import { motion } from "motion/react";

export function AIOrb() {
  return (
    <div className="relative w-32 h-32 mx-auto">
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute inset-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="absolute inset-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-white animate-pulse" />
      </div>
    </div>
  );
}
