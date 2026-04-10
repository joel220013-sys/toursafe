import { motion } from "motion/react";
import {
  Navigation,
  Users,
  Languages,
  Sparkles,
  AlertTriangle,
  Shield,
  MessageCircle,
  User,
  Building2,
  CreditCard,
  ArrowRight,
  CheckCircle,
  Play,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { ParticleBackground } from "../components/ParticleBackground";
import { AnimatedButton } from "../components/AnimatedButton";
import { GlassCard } from "../components/GlassCard";

const features = [
  {
    icon: Navigation,
    title: "Safe Navigation",
    description: "AI-powered route planning with real-time safety alerts",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Users,
    title: "Local Guides",
    description: "Connect with verified local experts and guides",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: Languages,
    title: "Multilingual Support",
    description: "Instant translation in 100+ languages",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    description: "Personalized suggestions based on your preferences",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: AlertTriangle,
    title: "Emergency SOS",
    description: "One-tap emergency response system",
    color: "from-red-500 to-orange-600",
  },
  {
    icon: Shield,
    title: "Scam Detection",
    description: "Real-time fraud and scam prevention",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: MessageCircle,
    title: "AI Assistant",
    description: "24/7 intelligent travel companion",
    color: "from-teal-500 to-cyan-600",
  },
  {
    icon: User,
    title: "Community Hub",
    description: "Share experiences and connect with travelers",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Building2,
    title: "Authority Dashboard",
    description: "Direct connection with local authorities",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: CreditCard,
    title: "Digital Identity",
    description: "Secure QR-based verification system",
    color: "from-amber-500 to-yellow-600",
  },
];

const steps = [
  { number: "01", title: "Sign Up", description: "Create your secure profile in seconds" },
  { number: "02", title: "Choose Destination", description: "AI analyzes safety and recommendations" },
  { number: "03", title: "Stay Protected", description: "Real-time monitoring and assistance" },
  { number: "04", title: "Explore Safely", description: "Enjoy your trip with complete peace of mind" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-900 text-white relative overflow-hidden">
      <ParticleBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-cyan-400 text-sm font-medium">🚀 Next-Gen Tourist Safety</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              AI-Powered
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Tourist Safety
              </span>
              <br />
              Ecosystem
            </h1>

            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Experience the future of travel safety with real-time AI protection, multilingual support,
              and instant emergency response.
            </p>

            <div className="flex flex-wrap gap-4">
              <AnimatedButton icon={<ArrowRight />} onClick={() => (window.location.href = "/app")}>
                Get Started Free
              </AnimatedButton>
              <AnimatedButton variant="secondary" icon={<Play />}>
                Watch Demo
              </AnimatedButton>
            </div>

            <div className="flex items-center gap-8 mt-8">
              <div>
                <div className="text-3xl font-bold text-cyan-400">500K+</div>
                <div className="text-sm text-white/60">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-400">150+</div>
                <div className="text-sm text-white/60">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">4.9★</div>
                <div className="text-sm text-white/60">User Rating</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-3xl opacity-20 blur-3xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />
              <GlassCard className="p-8 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  {features.slice(0, 4).map((feature, index) => (
                    <motion.div
                      key={index}
                      className="p-4 rounded-xl bg-white/5 border border-white/10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-3`}>
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-medium mb-1">{feature.title}</h3>
                      <p className="text-xs text-white/60">{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-4">Complete Safety Ecosystem</h2>
            <p className="text-xl text-white/70">10 powerful subsystems working together to protect you</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-white/70">Get started in 4 simple steps</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <GlassCard className="p-6 text-center h-full">
                  <div className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                  <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mt-4" />
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <GlassCard className="p-12 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold mb-6">Ready to Travel Safer?</h2>
              <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                Join thousands of travelers who trust SafeGuard AI for their journeys.
                Experience the future of tourist safety today.
              </p>
              <AnimatedButton
                icon={<ArrowRight />}
                onClick={() => (window.location.href = "/app")}
                className="text-lg px-8 py-4"
              >
                Start Your Safe Journey
              </AnimatedButton>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <span className="text-2xl font-bold">SafeGuard AI</span>
          </div>
          <p className="text-white/60">© 2026 SafeGuard AI. Protecting travelers worldwide.</p>
        </div>
      </footer>
    </div>
  );
}
