import { motion } from "motion/react";
import { MapPin, Navigation as NavIcon, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { MapWidget } from "../components/MapWidget";

export default function Navigation() {
  const routes = [
    {
      name: "Safest Route",
      distance: "2.3 km",
      time: "12 min",
      safetyScore: 98,
      type: "safe",
      highlights: ["Well-lit streets", "High police presence", "Tourist area"],
    },
    {
      name: "Fastest Route",
      distance: "1.8 km",
      time: "8 min",
      safetyScore: 75,
      type: "medium",
      highlights: ["Shorter distance", "Moderate traffic", "Mixed area"],
    },
    {
      name: "Avoid - Risky",
      distance: "1.5 km",
      time: "7 min",
      safetyScore: 45,
      type: "risky",
      highlights: ["Crime reports", "Poor lighting", "Isolated area"],
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Safe Navigation</h1>
        <p className="text-white/70">AI-powered route planning with real-time safety analysis</p>
      </motion.div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <MapWidget />
      </motion.div>

      {/* Route Options */}
      <div className="grid gap-4">
        <h2 className="text-2xl font-bold">Available Routes</h2>
        {routes.map((route, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    route.type === 'safe' ? 'bg-emerald-500/20 border border-emerald-400/30' :
                    route.type === 'medium' ? 'bg-yellow-500/20 border border-yellow-400/30' :
                    'bg-red-500/20 border border-red-400/30'
                  }`}>
                    {route.type === 'safe' ? <CheckCircle className="w-6 h-6 text-emerald-400" /> :
                     route.type === 'medium' ? <NavIcon className="w-6 h-6 text-yellow-400" /> :
                     <AlertTriangle className="w-6 h-6 text-red-400" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{route.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-white/70">
                      <span>📍 {route.distance}</span>
                      <span>⏱️ {route.time}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className={`w-5 h-5 ${
                      route.safetyScore >= 80 ? 'text-emerald-400' :
                      route.safetyScore >= 60 ? 'text-yellow-400' : 'text-red-400'
                    }`} />
                    <span className="text-2xl font-bold">{route.safetyScore}%</span>
                  </div>
                  <div className="text-xs text-white/60">Safety Score</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {route.highlights.map((highlight, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Heatmap Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <GlassCard className="p-6">
          <h3 className="font-bold mb-4">Safety Heatmap Legend</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500" />
              <div>
                <div className="font-medium">Safe Zone</div>
                <div className="text-xs text-white/60">80-100% safety</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-yellow-500" />
              <div>
                <div className="font-medium">Caution Zone</div>
                <div className="text-xs text-white/60">50-79% safety</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500" />
              <div>
                <div className="font-medium">Risky Zone</div>
                <div className="text-xs text-white/60">Below 50% safety</div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
