import { motion } from "motion/react";
import { Star, MapPin, Languages, CheckCircle, MessageCircle } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedButton } from "../components/AnimatedButton";

export default function Guides() {
  const guides = [
    {
      name: "Ramesh Kumar",
      location: "chitradurga",
      rating: 3.8,
      reviews: 234,
      languages: ["English", "telugu", "kannada","hindi"],
      specialties: ["History", "Food Tours", "Art"],
      price: "1500.rs",
      verified: true,
      image: "👩",
    },
    {
      name: "veeru patil",
      location: "chitradurga",
      rating: 4.8,
      reviews: 189,
      languages: ["English", "telugu", "kannada","hindi"],
      specialties: ["Architecture", "Photography"],
      price: "1000.rs",
      verified: true,
      image: "👨",
    },
    {
      name: "jeevan kumar",
      location: "hampi",
      rating: 5.0,
      reviews: 156,
      languages: ["English"],
      specialties: ["History", "Culture"],
      price: "2000.rs",
      verified: true,
      image: "🧑",
    },
    {
      name: "Ahmed Hassan",
      location: "",
      rating: 4.7,
      reviews: 203,
      languages: ["English", "French", "Arabic"],
      specialties: ["Museums", "History", "Local Cuisine"],
      price: "$42/hr",
      verified: true,
      image: "🧑",
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Local Guides</h1>
        <p className="text-white/70">Connect with verified local experts</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-4">
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 font-medium">
              All Guides
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Top Rated
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Food Tours
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              History
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Photography
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Guide Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {guides.map((guide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-5xl">{guide.image}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold">{guide.name}</h3>
                    {guide.verified && (
                      <CheckCircle className="w-5 h-5 text-cyan-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{guide.location}</span>
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      <span className="font-bold">{guide.rating}</span>
                      <span className="text-white/60 text-sm">({guide.reviews})</span>
                    </div>
                    <div className="text-emerald-400 font-bold">{guide.price}</div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Languages className="w-4 h-4 text-purple-400" />
                  <span className="text-sm font-medium">Languages:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {guide.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-xs"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <span className="text-sm font-medium mb-2 block">Specialties:</span>
                <div className="flex flex-wrap gap-2">
                  {guide.specialties.map((specialty, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-xs"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <AnimatedButton className="flex-1" icon={<MessageCircle />}>
                  Book Now
                </AnimatedButton>
                <AnimatedButton variant="secondary" className="flex-1">
                  View Profile
                </AnimatedButton>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
