import { motion } from "motion/react";
import { AlertCircle } from "lucide-react";

interface SOSButtonProps {
  onClick?: () => void;
  size?: "small" | "large";
}

export function SOSButton({ onClick, size = "large" }: SOSButtonProps) {
  const sizeClasses = size === "large" ? "w-64 h-64 text-3xl" : "w-16 h-16 text-sm";

  return (
    <motion.button
      onClick={onClick}
      className={`${sizeClasses} rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold shadow-2xl relative overflow-hidden`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        className="absolute inset-0 bg-red-400/50 rounded-full"
        animate={{
          scale: [1, 1.5, 1.5, 1],
          opacity: [0.8, 0, 0, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center gap-2">
        <AlertCircle className={size === "large" ? "w-16 h-16" : "w-6 h-6"} />
        <span>SOS</span>
      </div>
    </motion.button>
  );
}
