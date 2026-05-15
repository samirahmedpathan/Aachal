import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

import couplePhoto from "@assets/IMG_20260515_224724_868_1778865834882.jpg";
import mirrorSelfie from "@assets/IMG_20260515_224944_1778865855633.jpg";
import kurtaSitting1 from "@assets/IMG_20260515_224806_417_1778865855655.jpg";
import kurtaSitting2 from "@assets/IMG_20260515_224803_525_1778865855673.jpg";
import handsClassped from "@assets/IMG_20260515_224659_807_1778865855687.jpg";
import shadowsTogether from "@assets/IMG_20260515_224654_549_1778865855703.jpg";
import bwFeet from "@assets/IMG_20260515_224651_444_1778865855719.jpg";
import handsHeart from "@assets/IMG_20260515_224642_824_1778865855736.jpg";
import kodakFlex from "@assets/IMG_20260515_224618_200_1778865855753.jpg";
import firstPhoto from "@assets/IMG_20260515_224817_189_1778865679746.jpg";
import birthdayVideo from "@assets/VID_20260515_101559_945_1778865855772.mp4";

const photos = [
  { src: couplePhoto, caption: "The day it all began — and I knew you were my favourite person" },
  { src: mirrorSelfie, caption: "Even when you're just being you, you take my breath away" },
  { src: kurtaSitting1, caption: "Somewhere between hello and forever, I fell for you" },
  { src: kurtaSitting2, caption: "My favourite view in the whole world" },
  { src: handsClassped, caption: "These hands hold all my favourite moments" },
  { src: shadowsTogether, caption: "Even our shadows are inseparable" },
  { src: bwFeet, caption: "Side by side, just the way I like it" },
  { src: handsHeart, caption: "Where you are is where I want to be" },
  { src: kodakFlex, caption: "Strong, cute, and all mine" },
  { src: firstPhoto, caption: "This was the first picture I took of yours" },
];

const STAR_COLORS = ["#FFD700", "#FF69B4", "#00BFFF", "#ADFF2F", "#FF6B6B", "#DA70D6"];
const EMOJIS = ["🎉", "✨", "🎈", "💫", "🎊", "⭐", "🌟", "🎁", "💝", "🎂"];

function FloatingStar({ x, y, color, size, delay }: { x: number; y: number; color: string; size: number; delay: number }) {
  return (
    <motion.div
      style={{ position: "fixed", left: `${x}%`, top: `${y}%`, zIndex: 0, pointerEvents: "none", color, fontSize: size }}
      animate={{ y: [0, -18, 0], opacity: [0.5, 1, 0.5], scale: [1, 1.3, 1] }}
      transition={{ duration: 2.5 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      ★
    </motion.div>
  );
}

function FloatingEmoji({ emoji, x, delay }: { emoji: string; x: number; delay: number }) {
  return (
    <motion.div
      style={{ position: "fixed", left: `${x}%`, bottom: "-40px", zIndex: 0, pointerEvents: "none", fontSize: "1.5rem" }}
      animate={{ y: [0, -(typeof window !== "undefined" ? window.innerHeight + 100 : 900)], rotate: [0, 360] }}
      transition={{ duration: 10 + delay * 2, delay, repeat: Infinity, ease: "linear" }}
    >
      {emoji}
    </motion.div>
  );
}

const stars = Array.from({ length: 30 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  color: STAR_COLORS[i % STAR_COLORS.length],
  size: 10 + Math.random() * 14,
  delay: Math.random() * 2,
}));

const floatingEmojis = Array.from({ length: 15 }, (_, i) => ({
  emoji: EMOJIS[i % EMOJIS.length],
  x: Math.random() * 95,
  delay: Math.random() * 8,
}));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Gallery() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground py-12 px-4 md:px-8 relative overflow-x-hidden">

      {/* Animated background gradient blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #FFD700, #FF6B6B)", top: "10%", left: "-10%" }}
          animate={{ scale: [1, 1.3, 1], x: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #FF69B4, #DA70D6)", bottom: "10%", right: "-10%" }}
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-8 blur-[100px]"
          style={{ background: "radial-gradient(circle, #00BFFF, #ADFF2F)", top: "50%", left: "40%" }}
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Twinkling stars background */}
      {stars.map((s, i) => <FloatingStar key={i} {...s} />)}

      {/* Floating birthday emojis */}
      {floatingEmojis.map((e, i) => <FloatingEmoji key={i} {...e} />)}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto flex flex-col gap-14 relative z-10"
      >
        {/* Birthday Banner Header */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              href="/"
              className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-1 uppercase tracking-widest text-xs"
              data-testid="link-back"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </Link>
          </div>

          {/* Festive banner */}
          <div className="relative w-full max-w-2xl">
            <motion.div
              className="absolute inset-0 rounded-2xl blur-lg opacity-60"
              style={{ background: "linear-gradient(135deg, #FFD700, #FF6B6B, #FF69B4, #DA70D6, #00BFFF)" }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div
              className="relative rounded-2xl px-6 py-5 text-center border border-white/10 backdrop-blur-sm"
              style={{ background: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,105,180,0.15), rgba(0,191,255,0.15))" }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Sparkles className="text-yellow-400 w-5 h-5" />
                <span className="text-yellow-400 text-xs uppercase tracking-widest font-bold">Birthday Gallery</span>
                <Sparkles className="text-yellow-400 w-5 h-5" />
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wide">
                🎂 Our Memories 🎂
              </h2>
              <p className="text-white/60 text-sm mt-1 italic">Every picture tells our story</p>
            </div>
          </div>

          {/* Garland decoration */}
          <div className="flex gap-1 text-2xl select-none">
            {["🎉", "🎈", "🎊", "🎈", "🎉", "🎈", "🎊", "🎈", "🎉"].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 1.2, delay: i * 0.12, repeat: Infinity }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Photo masonry grid */}
        <div className="columns-1 sm:columns-2 gap-6 space-y-6">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="break-inside-avoid flex flex-col gap-2"
              data-testid={`photo-card-${i}`}
            >
              <div className="relative group rounded-2xl overflow-hidden">
                {/* Glowing frame */}
                <motion.div
                  className="absolute -inset-0.5 rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${STAR_COLORS[i % STAR_COLORS.length]}, ${STAR_COLORS[(i + 2) % STAR_COLORS.length]})` }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2.5, delay: i * 0.2, repeat: Infinity }}
                />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 z-10">
                  <img
                    src={photo.src}
                    alt={`Memory ${i + 1}`}
                    className="w-full object-cover"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <p className="text-white text-xs italic">"{photo.caption}"</p>
                  </div>
                </div>
                {/* Corner sparkle */}
                <motion.div
                  className="absolute top-2 right-2 text-lg z-20 pointer-events-none"
                  animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                >
                  ✨
                </motion.div>
              </div>
              <p className="text-center text-muted-foreground italic text-sm tracking-wide px-2">
                "{photo.caption}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Life quote + Video */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-6 pt-4">
          <motion.div
            className="relative px-8 py-4 rounded-2xl text-center"
            style={{ background: "linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,105,180,0.1))" }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{ border: "1px solid rgba(255,215,0,0.3)" }}
              animate={{ boxShadow: ["0 0 15px rgba(255,215,0,0.2)", "0 0 30px rgba(255,105,180,0.3)", "0 0 15px rgba(255,215,0,0.2)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <p className="relative text-2xl md:text-3xl font-bold text-white italic tracking-wide">
              "Life is so good when you're with me" 💛
            </p>
          </motion.div>

          <div className="w-full max-w-2xl rounded-2xl overflow-hidden border border-accent/40 glow-box">
            <video
              src={birthdayVideo}
              controls
              className="w-full"
              data-testid="video-birthday"
            />
          </div>
        </motion.div>

        {/* Next button */}
        <motion.div variants={itemVariants} className="flex justify-center pb-8">
          <Link
            href="/message"
            className="group flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-accent text-accent font-bold rounded-full uppercase tracking-wider transition-all hover:bg-accent/20 glow-box"
            data-testid="link-message"
          >
            Read My Letter to You <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
