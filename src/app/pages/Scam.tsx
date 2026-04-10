import { motion } from "motion/react";
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Flag } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedButton } from "../components/AnimatedButton";

export default function Scam() {
  const scamAlerts = [
    {
      title: "Fake Taxi Service",
      risk: "High",
      location: "Charles de Gaulle Airport",
      reports: 234,
      description: "Unlicensed taxis overcharging tourists",
      date: "2 hours ago",
    },
    {
      title: "Gold Ring Scam",
      risk: "Medium",
      location: "Near Eiffel Tower",
      reports: 156,
      description: "People dropping fake gold rings",
      date: "5 hours ago",
    },
    {
      title: "Fake Petition",
      risk: "High",
      location: "Champs-Élysées",
      reports: 189,
      description: "Clipboard scammers pickpocketing",
      date: "1 day ago",
    },
  ];

  const safetyTips = [
    "Always use official taxi services",
    "Keep valuables in front pockets",
    "Be wary of strangers offering help",
    "Verify restaurant prices before ordering",
    "Don't sign petitions from strangers",
    "Use ATMs inside banks",
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Scam Detection</h1>
        <p className="text-white/70">Real-time fraud and scam prevention</p>
      </motion.div>

      {/* Risk Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="12"
                  />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 70 * (1 - 0.85) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-4xl font-bold text-emerald-400">85</div>
                  <div className="text-sm text-white/60">Safety Score</div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-4">Your Current Risk Level: Low</h2>
              <p className="text-white/70 mb-4">
                Based on your location and recent activity, you're in a relatively safe area. However,
                stay alert for common tourist scams.
              </p>
              <div className="flex gap-3">
                <AnimatedButton variant="secondary" icon={<Flag />}>
                  Report Scam
                </AnimatedButton>
                <AnimatedButton variant="secondary" icon={<Shield />}>
                  View Safety Tips
                </AnimatedButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Active Scam Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold mb-4">Active Scam Alerts in Your Area</h2>
        <div className="space-y-4">
          {scamAlerts.map((alert, index) => (
            <GlassCard key={index} className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    alert.risk === "High"
                      ? "bg-red-500/20 border border-red-400/30"
                      : "bg-yellow-500/20 border border-yellow-400/30"
                  }`}
                >
                  <AlertTriangle
                    className={`w-6 h-6 ${
                      alert.risk === "High" ? "text-red-400" : "text-yellow-400"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{alert.title}</h3>
                      <p className="text-white/70 text-sm mb-2">{alert.description}</p>
                      <div className="flex items-center gap-4 text-sm text-white/60">
                        <span>📍 {alert.location}</span>
                        <span>🚩 {alert.reports} reports</span>
                        <span>⏰ {alert.date}</span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        alert.risk === "High"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {alert.risk} Risk
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Safety Tips */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              Safety Tips
            </h3>
            <div className="space-y-2">
              {safetyTips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold mb-4">Report a Scam</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Scam Type</label>
                <select className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white">
                  <option>Select type...</option>
                  <option>Fake Taxi</option>
                  <option>Overcharging</option>
                  <option>Pickpocketing</option>
                  <option>Fake Goods</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Where did this happen?"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Description</label>
                <textarea
                  placeholder="Describe what happened..."
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-white/40 resize-none h-24"
                />
              </div>
              <AnimatedButton icon={<Flag />} className="w-full">
                Submit Report
              </AnimatedButton>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GlassCard className="p-6">
          <h3 className="text-xl font-bold mb-6">Scam Statistics (Last 30 Days)</h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "Total Reports", value: "1,234", icon: Flag, color: "text-cyan-400" },
              { label: "Resolved Cases", value: "892", icon: CheckCircle, color: "text-emerald-400" },
              { label: "Active Alerts", value: "47", icon: AlertTriangle, color: "text-yellow-400" },
              { label: "Safety Trend", value: "+12%", icon: TrendingUp, color: "text-purple-400" },
            ].map((stat, index) => (
              <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
