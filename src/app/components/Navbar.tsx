import { motion } from "motion/react";
import { Shield } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";

export function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/5 border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-cyan-400" />
          <span className="text-2xl font-bold text-white">SafeGuard AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("features")} className="text-white/80 hover:text-white transition-colors">
            Features
          </button>
          <button onClick={() => scrollToSection("how-it-works")} className="text-white/80 hover:text-white transition-colors">
            How It Works
          </button>
          <button onClick={() => scrollToSection("demo")} className="text-white/80 hover:text-white transition-colors">
            Demo
          </button>
        </div>

        <AnimatedButton onClick={() => window.location.href = "/app"}>
          Get Started
        </AnimatedButton>
      </div>
    </motion.nav>
  );
}
