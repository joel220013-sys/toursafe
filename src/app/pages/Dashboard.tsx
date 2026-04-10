import { motion } from "motion/react";
import {
  Navigation,
  Users,
  Languages,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Clock,
  Star,
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { MapWidget } from "../components/MapWidget";
import { AnimatedButton } from "../components/AnimatedButton";
import { useLocation } from "../hooks/useLocation";
import { useNearbyAttractions } from "../hooks/useNearbyAttractions";

export default function Dashboard() {
  const { location, loading: locationLoading, error: locationError } = useLocation();
  const { attractions, loading: attractionsLoading } = useNearbyAttractions(location);
  const quickActions = [
    { icon: Users, label: "Find Guide", color: "from-emerald-500 to-green-500", path: "/app/guides" },
    { icon: Languages, label: "Translate", color: "from-purple-500 to-pink-500", path: "/app/translation" },
    { icon: Navigation, label: "Safe Route", color: "from-cyan-500 to-blue-500", path: "/app/navigation" },
    { icon: AlertTriangle, label: "Emergency", color: "from-red-500 to-orange-500", path: "/app/emergency" },
  ];

  const alerts = [
    { type: "warning", message: "Heavy tourist traffic in downtown area", time: "5 min ago" },
    { type: "info", message: "New scam alert: Fake taxi service", time: "1 hour ago" },
    { type: "success", message: "Your location is in a safe zone", time: "2 hours ago" },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-white/70">Welcome back! Here's your safety overview</p>
      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: "Safety Score", value: "94%", icon: TrendingUp, color: "text-emerald-400" },
          {
            label: "Current Location",
            value: locationLoading
              ? "Loading..."
              : locationError
              ? "Location unavailable"
              : location?.city && location?.country
              ? `${location.city}, ${location.country}`
              : location
              ? `${location.lat.toFixed(2)}, ${location.lng.toFixed(2)}`
              : "Unknown",
            icon: MapPin,
            color: "text-cyan-400"
          },
          { label: "Active Alerts", value: "2", icon: AlertTriangle, color: "text-yellow-400" },
          { label: "Trip Days", value: "3/7", icon: Clock, color: "text-purple-400" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-4">Live Location</h2>
            <MapWidget />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <GlassCard key={index} className="p-6 text-center cursor-pointer" hover>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${action.color} flex items-center justify-center mx-auto mb-3`}>
                    <action.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="font-medium">{action.label}</div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-4">Active Alerts</h2>
            <GlassCard className="p-4">
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className={`w-5 h-5 mt-0.5 ${
                        alert.type === 'warning' ? 'text-yellow-400' :
                        alert.type === 'info' ? 'text-cyan-400' : 'text-emerald-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm mb-1">{alert.message}</p>
                        <p className="text-xs text-white/50">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">AI Recommendations</h2>
            <GlassCard className="p-4">
              <div className="space-y-3">
                {attractionsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mx-auto mb-2"></div>
                      <p className="text-white/60 text-sm">Finding nearby attractions...</p>
                    </div>
                  </div>
                ) : attractions.length > 0 ? (
                  attractions.map((rec, index) => (
                    <div key={index} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{rec.image}</div>
                        <div className="flex-1">
                          <h3 className="font-medium text-sm">{rec.title}</h3>
                          <p className="text-xs text-white/50">{rec.category}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium">{rec.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-white/60 text-sm">No recommendations available</p>
                    <p className="text-white/40 text-xs mt-1">Try refreshing or check your location</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
