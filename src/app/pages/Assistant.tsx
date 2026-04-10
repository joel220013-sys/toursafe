import { motion } from "motion/react";
import { Send, Mic, Paperclip, Bot } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AIOrb } from "../components/AIOrb";
import { useState } from "react";

export default function Assistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "ai",
      text: "Hello! I'm your AI travel assistant. How can I help you today?",
      time: "10:00 AM",
    },
    {
      type: "user",
      text: "What are the best restaurants near me?",
      time: "10:01 AM",
    },
    {
      type: "ai",
      text: "Based on your location and preferences, I recommend: 1) Le Petit Bistro (4.9★) - French cuisine, 2) Chez Marie (4.8★) - Traditional cooking, 3) La Bonne Table (4.7★) - Fine dining. Would you like more details about any of these?",
      time: "10:01 AM",
    },
  ]);

  const quickQuestions = [
    "🗺️ Find safe routes nearby",
    "🍽️ Recommend restaurants",
    "🏨 Find hotels",
    "🎫 Book attractions",
    "📍 What's around me?",
    "🚨 Emergency help",
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">AI Assistant</h1>
        <p className="text-white/70">24/7 intelligent travel companion</p>
      </motion.div>

      {/* AI Orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-8">
          <div className="text-center">
            <AIOrb />
            <h2 className="text-2xl font-bold mt-6 mb-2">AI Travel Assistant Active</h2>
            <p className="text-white/70">Ask me anything about your trip</p>
          </div>
        </GlassCard>
      </motion.div>

      {/* Chat Interface */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold">SafeGuard AI Assistant</h3>
                  <p className="text-xs text-emerald-400">● Online</p>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto mb-4 space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-md p-4 rounded-2xl ${
                        msg.type === "user"
                          ? "bg-gradient-to-r from-cyan-500 to-emerald-500"
                          : "bg-white/10 border border-white/10"
                      }`}
                    >
                      <p className="text-sm mb-1">{msg.text}</p>
                      <p className="text-xs text-white/60">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-3">
                <button className="p-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-400/50"
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && message.trim()) {
                      setMessages([
                        ...messages,
                        {
                          type: "user",
                          text: message,
                          time: new Date().toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          }),
                        },
                      ]);
                      setMessage("");
                    }
                  }}
                />
                <button className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 transition-colors">
                  <Send className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl bg-purple-500/20 border border-purple-400/30 hover:bg-purple-500/30 transition-colors">
                  <Mic className="w-5 h-5 text-purple-400" />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4">Quick Questions</h3>
              <div className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="w-full text-left p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
                    onClick={() => setMessage(question)}
                  >
                    {question}
                  </button>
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
              <h3 className="font-bold mb-4">AI Capabilities</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-cyan-400">🧠</span>
                    <span className="text-sm font-medium">Smart Recommendations</span>
                  </div>
                  <p className="text-xs text-white/60">Personalized suggestions based on your preferences</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-emerald-400">🗺️</span>
                    <span className="text-sm font-medium">Route Planning</span>
                  </div>
                  <p className="text-xs text-white/60">Safe and efficient navigation assistance</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-purple-400">🌐</span>
                    <span className="text-sm font-medium">Translation</span>
                  </div>
                  <p className="text-xs text-white/60">Instant language translation support</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-yellow-400">🚨</span>
                    <span className="text-sm font-medium">Safety Alerts</span>
                  </div>
                  <p className="text-xs text-white/60">Real-time scam and danger warnings</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
