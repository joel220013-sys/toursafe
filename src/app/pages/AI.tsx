import { motion } from "motion/react";
import { Sparkles, Star, MapPin, Utensils, Camera, ShoppingBag } from "lucide-react";
import { GlassCard } from "../components/GlassCard";

export default function AI() {
  const recommendations = [
    {
      category: "Restaurants",
      icon: Utensils,
      color: "from-orange-500 to-red-500",
      items: [
        { name: "Le Petit Bistro", rating: 4.9, price: "€€€", match: 95 },
        { name: "Chez Marie", rating: 4.8, price: "€€", match: 92 },
        { name: "La Bonne Table", rating: 4.7, price: "€€€€", match: 88 },
      ],
    },
    {
      category: "Attractions",
      icon: Camera,
      color: "from-cyan-500 to-blue-500",
      items: [
        { name: "Eiffel Tower Sunset", rating: 5.0, price: "€€", match: 98 },
        { name: "Louvre Private Tour", rating: 4.9, price: "€€€", match: 94 },
        { name: "Seine River Cruise", rating: 4.8, price: "€", match: 91 },
      ],
    },
    {
      category: "Shopping",
      icon: ShoppingBag,
      color: "from-purple-500 to-pink-500",
      items: [
        { name: "Champs-Élysées", rating: 4.7, price: "€€€€", match: 89 },
        { name: "Le Marais Boutiques", rating: 4.8, price: "€€", match: 93 },
        { name: "Galeries Lafayette", rating: 4.9, price: "€€€", match: 90 },
      ],
    },
  ];

  const filters = [
    "Budget Friendly",
    "Luxury",
    "Family Friendly",
    "Solo Travel",
    "Romantic",
    "Adventure",
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">AI Recommendations</h1>
        <p className="text-white/70">Personalized suggestions powered by AI</p>
      </motion.div>

      {/* Preference Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-bold">Your Preferences</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  index === 0
                    ? "bg-cyan-500/20 border-cyan-400/30 text-cyan-400"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Recommendations */}
      <div className="space-y-6">
        {recommendations.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + catIndex * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold">{category.category}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {category.items.map((item, itemIndex) => (
                <GlassCard key={itemIndex} className="p-6" hover>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-white/70">
                        <MapPin className="w-4 h-4" />
                        <span>Paris, France</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold">{item.rating}</span>
                      </div>
                      <div className="text-emerald-400 text-sm font-medium">{item.price}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/70">AI Match Score</span>
                      <span className="font-bold text-cyan-400">{item.match}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.match}%` }}
                        transition={{ delay: 0.5 + catIndex * 0.1 + itemIndex * 0.1, duration: 0.8 }}
                      />
                    </div>
                  </div>

                  <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors font-medium">
                    View Details
                  </button>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Personalization Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <GlassCard className="p-6">
          <h3 className="text-xl font-bold mb-4">💡 Personalization Tips</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/70">
                The more you interact with recommendations, the better our AI understands your preferences
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/70">
                Rate your experiences to get more accurate suggestions in the future
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/70">
                Update your preferences anytime to see fresh recommendations
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
