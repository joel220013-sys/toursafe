import { motion } from "motion/react";
import { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
  icon?: ReactNode;
}

export function AnimatedButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  icon,
}: AnimatedButtonProps) {
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600",
    secondary: "bg-white/10 hover:bg-white/20 border border-white/30",
    danger: "bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600",
  };

  return (
    <motion.button
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-medium text-white flex items-center gap-2 ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {icon}
      {children}
    </motion.button>
  );
}
