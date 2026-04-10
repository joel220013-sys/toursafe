import { motion } from "motion/react";
import { Phone, MapPin, User, Clock, AlertCircle } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { SOSButton } from "../components/SOSButton";

export default function Emergency() {
  const emergencyContacts = [
    { name: "Police", number: "17", icon: "🚔", color: "from-blue-500 to-cyan-500" },
    { name: "Medical", number: "15", icon: "🏥", color: "from-red-500 to-pink-500" },
    { name: "Fire Department", number: "18", icon: "🚒", color: "from-orange-500 to-red-500" },
    { name: "Tourist Police", number: "+33 1 53 71 53 71", icon: "👮", color: "from-purple-500 to-blue-500" },
    { name: "Embassy", number: "+33 1 43 12 22 22", icon: "🏛️", color: "from-emerald-500 to-green-500" },
    { name: "Poison Control", number: "+33 1 40 05 48 48", icon: "☠️", color: "from-yellow-500 to-orange-500" },
  ];

  const recentAlerts = [
    { type: "Medical", time: "2 hours ago", status: "Resolved", location: "Eiffel Tower" },
    { type: "Lost Item", time: "5 hours ago", status: "In Progress", location: "Louvre Museum" },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Emergency SOS</h1>
        <p className="text-white/70">One-tap emergency response system</p>
      </motion.div>

      {/* SOS Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Press for Immediate Help</h2>
            <p className="text-white/70 mb-8 max-w-md mx-auto">
              Your location and emergency info will be sent to local authorities and your emergency contacts
            </p>
            <div className="flex justify-center mb-6">
              <SOSButton
                onClick={() =>
                  alert("Emergency Alert Sent!\nLocation: Paris, France\nAuthorities notified")
                }
              />
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Location Tracked</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Auto-Dialing</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Contacts Notified</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Emergency Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold mb-4">Emergency Hotlines</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {emergencyContacts.map((contact, index) => (
            <GlassCard key={index} className="p-6 cursor-pointer" hover>
              <div className="flex items-center gap-4 mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${contact.color} flex items-center justify-center text-2xl`}>
                  {contact.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{contact.name}</h3>
                  <p className="text-2xl font-bold text-cyan-400">{contact.number}</p>
                </div>
              </div>
              <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </button>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Emergency Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold mb-4">Your Emergency Profile</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Blood Type</div>
                <div className="font-medium">O+</div>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Allergies</div>
                <div className="font-medium">Penicillin, Peanuts</div>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Emergency Contact</div>
                <div className="font-medium">John Doe - +1 234 567 8900</div>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Insurance</div>
                <div className="font-medium">Global Travel Insurance #123456</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold mb-4">Recent Alerts</h3>
            <div className="space-y-3">
              {recentAlerts.map((alert, index) => (
                <div key={index} className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold">{alert.type}</h4>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            alert.status === "Resolved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {alert.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-white/60">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{alert.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{alert.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
