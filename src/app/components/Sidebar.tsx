import { motion } from "motion/react";
import { NavLink } from "react-router";
import {
  LayoutDashboard,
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
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/app" },
  { icon: Navigation, label: "Safe Navigation", path: "/app/navigation" },
  { icon: Users, label: "Local Guides", path: "/app/guides" },
  { icon: Languages, label: "Multilingual", path: "/app/translation" },
  { icon: Sparkles, label: "AI Recommendation", path: "/app/ai" },
  { icon: AlertTriangle, label: "Emergency", path: "/app/emergency" },
  { icon: Shield, label: "Scam Detection", path: "/app/scam" },
  { icon: MessageCircle, label: "AI Assistant", path: "/app/assistant" },
  { icon: User, label: "Community", path: "/app/community" },
  { icon: Building2, label: "Authority Dashboard", path: "/app/authority" },
  { icon: CreditCard, label: "Digital ID", path: "/app/identity" },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden backdrop-blur-lg bg-white/10 p-3 rounded-xl border border-white/20"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
      </button>

      <motion.aside
        className="fixed left-0 top-0 h-screen backdrop-blur-lg bg-white/5 border-r border-white/10 z-40 overflow-y-auto"
        initial={{ x: 0 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-72 p-6">
          <div className="flex items-center gap-3 mb-8 mt-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">SafeGuard AI</h2>
              <p className="text-white/60 text-xs">Tourist Safety Hub</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/app"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-400/30 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={`w-5 h-5 ${isActive ? "text-cyan-400" : ""}`} />
                    <span className="font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </motion.aside>
    </>
  );
}
