import { motion } from "motion/react";
import { MessageSquare, ThumbsUp, Star, MapPin, Clock, User, TrendingUp } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedButton } from "../components/AnimatedButton";

export default function Community() {
  const posts = [
    {
      user: "Sarah Johnson",
      avatar: "👩",
      location: "Eiffel Tower",
      time: "2 hours ago",
      rating: 5,
      content: "Amazing experience! The sunset view from the top was breathtaking. Highly recommend booking tickets in advance to avoid long queues.",
      likes: 234,
      comments: 45,
      helpful: true,
    },
    {
      user: "Mike Chen",
      avatar: "🧑",
      location: "Louvre Museum",
      time: "5 hours ago",
      rating: 4,
      content: "Great museum but very crowded. Pro tip: Enter through the Carousel entrance - much shorter lines!",
      likes: 189,
      comments: 32,
      helpful: true,
    },
    {
      user: "Emma Wilson",
      avatar: "👩‍🦰",
      location: "Le Marais",
      time: "1 day ago",
      rating: 5,
      content: "Best shopping district in Paris! Found amazing vintage boutiques and the cafes are incredible.",
      likes: 156,
      comments: 28,
      helpful: false,
    },
  ];

  const topContributors = [
    { name: "Alex Turner", posts: 234, helpful: 189, avatar: "🧑‍💼" },
    { name: "Lisa Park", posts: 198, helpful: 156, avatar: "👩‍💼" },
    { name: "David Kim", posts: 167, helpful: 142, avatar: "👨‍💼" },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Community Hub</h1>
        <p className="text-white/70">Share experiences and connect with travelers</p>
      </motion.div>

      {/* Create Post */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="p-6">
          <h3 className="font-bold mb-4">Share Your Experience</h3>
          <div className="space-y-4">
            <textarea
              placeholder="What would you like to share with the community?"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 resize-none h-24 focus:outline-none focus:border-cyan-400/50"
            />
            <div className="flex items-center gap-3">
              <select className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white text-sm">
                <option>Select Location</option>
                <option>Eiffel Tower</option>
                <option>Louvre Museum</option>
                <option>Notre-Dame</option>
                <option>Arc de Triomphe</option>
              </select>
              <div className="flex items-center gap-2">
                <span className="text-sm">Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-yellow-400 cursor-pointer hover:fill-yellow-400" />
                ))}
              </div>
              <div className="ml-auto">
                <AnimatedButton icon={<MessageSquare />}>
                  Post
                </AnimatedButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard className="p-4">
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 font-medium">
              All Posts
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Most Helpful
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Recent
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
              Top Rated
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Posts and Sidebar */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{post.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold">{post.user}</h3>
                        <div className="flex items-center gap-3 text-sm text-white/60">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{post.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{post.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: post.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>

                    <p className="text-white/90 mb-4">{post.content}</p>

                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-sm text-white/70 hover:text-cyan-400 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span>{post.likes} likes</span>
                      </button>
                      <button className="flex items-center gap-2 text-sm text-white/70 hover:text-emerald-400 transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        <span>{post.comments} comments</span>
                      </button>
                      {post.helpful && (
                        <span className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                          ✓ Helpful
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                Top Contributors
              </h3>
              <div className="space-y-3">
                {topContributors.map((contributor, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                  >
                    <div className="text-3xl">{contributor.avatar}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{contributor.name}</h4>
                      <div className="flex items-center gap-3 text-xs text-white/60">
                        <span>{contributor.posts} posts</span>
                        <span className="text-emerald-400">{contributor.helpful} helpful</span>
                      </div>
                    </div>
                    <div className="text-2xl">{index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard className="p-6">
              <h3 className="font-bold mb-4">Community Stats</h3>
              <div className="space-y-4">
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">12,456</div>
                  <div className="text-sm text-white/60">Active Members</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">8,932</div>
                  <div className="text-sm text-white/60">Reviews Posted</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-bold text-purple-400 mb-1">4.8★</div>
                  <div className="text-sm text-white/60">Average Rating</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
