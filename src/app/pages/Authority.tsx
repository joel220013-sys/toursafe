import { motion } from "motion/react";
import { BarChart3, AlertTriangle, Users, CheckCircle, TrendingUp, MapPin } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { MapWidget } from "../components/MapWidget";

export default function Authority() {
  const stats = [
    { label: "Active Cases", value: "23", change: "+5", icon: AlertTriangle, color: "text-yellow-400" },
    { label: "Resolved Today", value: "47", change: "+12", icon: CheckCircle, color: "text-emerald-400" },
    { label: "Tourists Assisted", value: "1,234", change: "+234", icon: Users, color: "text-cyan-400" },
    { label: "Response Time", value: "3.2 min", change: "-0.5", icon: TrendingUp, color: "text-purple-400" },
  ];

  const activeCases = [
    {
      id: "T-2024-0412-001",
      type: "Medical Emergency",
      location: "Eiffel Tower",
      priority: "High",
      status: "In Progress",
      time: "5 min ago",
      officer: "Officer Dupont",
    },
    {
      id: "T-2024-0412-002",
      type: "Lost Property",
      location: "Louvre Museum",
      priority: "Medium",
      status: "Assigned",
      time: "15 min ago",
      officer: "Officer Martin",
    },
    {
      id: "T-2024-0412-003",
      type: "Scam Report",
      location: "Champs-Élysées",
      priority: "Medium",
      status: "Investigating",
      time: "30 min ago",
      officer: "Officer Laurent",
    },
  ];

  const recentAlerts = [
    { type: "High tourist traffic", location: "Notre-Dame", severity: "Info" },
    { type: "Scam activity reported", location: "Arc de Triomphe", severity: "Warning" },
    { type: "Weather alert", location: "City-wide", severity: "Info" },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Authority Dashboard</h1>
        <p className="text-white/70">Real-time monitoring and case management</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    stat.change.startsWith("+")
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-cyan-500/20 text-cyan-400"
                  }`}
                >
                  {stat.change}
                </span>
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
            <h2 className="text-2xl font-bold mb-4">Live Incident Map</h2>
            <MapWidget />
          </motion.div>

          {/* Active Cases */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold mb-4">Active Cases</h2>
            <div className="space-y-4">
              {activeCases.map((case_item, index) => (
                <GlassCard key={index} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg">{case_item.type}</h3>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            case_item.priority === "High"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {case_item.priority} Priority
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-cyan-500/20 text-cyan-400">
                          {case_item.status}
                        </span>
                      </div>
                      <div className="text-sm text-white/60 mb-1">Case ID: {case_item.id}</div>
                      <div className="flex items-center gap-4 text-sm text-white/70">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{case_item.location}</span>
                        </div>
                        <span>⏰ {case_item.time}</span>
                        <span>👮 {case_item.officer}</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 hover:bg-cyan-500/30 transition-colors text-sm font-medium">
                      View Details
                    </button>
                  </div>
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
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4">Recent Alerts</h3>
              <div className="space-y-3">
                {recentAlerts.map((alert, index) => (
                  <div key={index} className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-start gap-2">
                      <AlertTriangle
                        className={`w-5 h-5 mt-0.5 ${
                          alert.severity === "Warning" ? "text-yellow-400" : "text-cyan-400"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium mb-1">{alert.type}</p>
                        <p className="text-xs text-white/60">{alert.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Charts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                Case Distribution
              </h3>
              <div className="space-y-3">
                {[
                  { type: "Medical", count: 45, color: "bg-red-500" },
                  { type: "Lost Property", count: 89, color: "bg-yellow-500" },
                  { type: "Scams", count: 67, color: "bg-orange-500" },
                  { type: "Theft", count: 34, color: "bg-purple-500" },
                  { type: "Other", count: 23, color: "bg-cyan-500" },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1 text-sm">
                      <span>{item.type}</span>
                      <span className="font-bold">{item.count}</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${item.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.count / 258) * 100}%` }}
                        transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 hover:bg-cyan-500/30 transition-colors text-sm font-medium">
                  Create New Case
                </button>
                <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm">
                  Generate Report
                </button>
                <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm">
                  View All Cases
                </button>
                <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm">
                  Send Alert
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
