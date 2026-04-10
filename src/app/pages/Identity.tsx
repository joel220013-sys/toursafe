import { motion } from "motion/react";
import { QrCode, User, Shield, Camera, Download, Share2 } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedButton } from "../components/AnimatedButton";

export default function Identity() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Digital Identity</h1>
        <p className="text-white/70">Secure QR-based verification system</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* QR Code Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-6">Your Digital ID</h2>
              
              {/* QR Code */}
              <div className="relative mb-6">
                <div className="w-64 h-64 mx-auto bg-white rounded-2xl p-6 relative">
                  <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 p-6">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`${
                          Math.random() > 0.5 ? "bg-black" : "bg-white"
                        }`}
                      />
                    ))}
                  </div>
                  {/* QR Code corners */}
                  <div className="absolute top-6 left-6 w-12 h-12 border-4 border-black" />
                  <div className="absolute top-6 right-6 w-12 h-12 border-4 border-black" />
                  <div className="absolute bottom-6 left-6 w-12 h-12 border-4 border-black" />
                  
                  {/* Center logo */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-3xl opacity-20 blur-2xl -z-10"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </div>

              <div className="mb-6">
                <div className="text-sm text-white/60 mb-1">ID Number</div>
                <div className="font-mono text-lg font-bold">TID-2024-042316</div>
              </div>

              <div className="flex gap-3 justify-center">
                <AnimatedButton variant="secondary" icon={<Download />} className="text-sm">
                  Download
                </AnimatedButton>
                <AnimatedButton variant="secondary" icon={<Share2 />} className="text-sm">
                  Share
                </AnimatedButton>
                <AnimatedButton variant="secondary" icon={<Camera />} className="text-sm">
                  Scan QR
                </AnimatedButton>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 flex items-center justify-center text-4xl">
                👤
              </div>
              <div>
                <h2 className="text-2xl font-bold">John Doe</h2>
                <div className="flex items-center gap-2 text-emerald-400">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm">Verified Tourist</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Full Name</div>
                <div className="font-medium">John Michael Doe</div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Nationality</div>
                <div className="font-medium">🇺🇸 United States</div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Passport Number</div>
                <div className="font-medium font-mono">US123456789</div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Trip Duration</div>
                <div className="font-medium">April 10 - April 17, 2026</div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Accommodation</div>
                <div className="font-medium">Hotel Le Marais, Paris</div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-white/60 mb-1">Emergency Contact</div>
                <div className="font-medium">Jane Doe - +1 234 567 8900</div>
              </div>
            </div>

            <AnimatedButton className="w-full mt-6" icon={<User />}>
              Edit Profile
            </AnimatedButton>
          </GlassCard>
        </motion.div>
      </div>

      {/* Security Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold mb-4">Security Features</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <GlassCard className="p-6" hover>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold mb-2">Encrypted Data</h3>
            <p className="text-sm text-white/70">
              All your personal information is encrypted with military-grade security
            </p>
          </GlassCard>

          <GlassCard className="p-6" hover>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold mb-2">Unique QR Code</h3>
            <p className="text-sm text-white/70">
              Your QR code is unique and changes every 24 hours for maximum security
            </p>
          </GlassCard>

          <GlassCard className="p-6" hover>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold mb-2">Instant Verification</h3>
            <p className="text-sm text-white/70">
              Authorities can verify your identity instantly by scanning your QR code
            </p>
          </GlassCard>
        </div>
      </motion.div>

      {/* Usage Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-8">
          <h2 className="text-2xl font-bold mb-6">How to Use Your Digital ID</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Save QR Code",
                description: "Download your QR code to your phone's wallet or save as screenshot",
              },
              {
                step: "2",
                title: "Show When Needed",
                description: "Present your QR code when requested by authorities or services",
              },
              {
                step: "3",
                title: "Instant Verification",
                description: "Your identity and travel details are verified instantly",
              },
              {
                step: "4",
                title: "Stay Secure",
                description: "Never share your QR code publicly or on social media",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
