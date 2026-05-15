import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import couplePhoto from "@assets/IMG_20260515_224724_868_1778865834882.jpg";

const CONFETTI_COLORS = [
  "#FFD700", "#FF6B6B", "#FF69B4", "#00BFFF", "#FF4500",
  "#ADFF2F", "#FF1493", "#FFA500", "#DA70D6", "#00FA9A",
];

function Confetti() {
  const pieces = Array.from({ length: 80 });
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {pieces.map((_, i) => {
        const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = 3 + Math.random() * 4;
        const size = 6 + Math.random() * 8;
        const rotate = Math.random() * 360;
        return (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              left: `${left}%`,
              top: "-20px",
              width: size,
              height: size * (Math.random() > 0.5 ? 1 : 2.5),
              backgroundColor: color,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
              rotate,
            }}
            animate={{
              y: ["0vh", "110vh"],
              rotate: [rotate, rotate + 360 * (Math.random() > 0.5 ? 1 : -1)],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}

function Firework({ x, y, delay }: { x: number; y: number; delay: number }) {
  const sparks = Array.from({ length: 12 });
  return (
    <>
      {sparks.map((_, i) => {
        const angle = (i / 12) * 360;
        const rad = (angle * Math.PI) / 180;
        const dist = 60 + Math.random() * 60;
        return (
          <motion.div
            key={i}
            style={{
              position: "fixed",
              left: `${x}%`,
              top: `${y}%`,
              width: 4,
              height: 4,
              borderRadius: "50%",
              backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              zIndex: 1,
              pointerEvents: "none",
            }}
            animate={{
              x: [0, Math.cos(rad) * dist],
              y: [0, Math.sin(rad) * dist],
              opacity: [1, 1, 0],
              scale: [1.5, 0.5],
            }}
            transition={{
              duration: 1.2,
              delay,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: "easeOut",
            }}
          />
        );
      })}
    </>
  );
}

function BirthdayCake() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      className="flex flex-col items-center select-none"
    >
      {/* Candles */}
      <div className="flex gap-3 mb-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 0.6 + i * 0.15, repeat: Infinity }}
              className="text-xl"
            >
              🔥
            </motion.div>
            <div className="w-2 h-8 rounded-full" style={{ background: ["#FF6B6B", "#FFD700", "#00BFFF"][i] }} />
          </div>
        ))}
      </div>
      {/* Cake layers */}
      <div className="relative">
        <div className="w-32 h-12 rounded-t-xl flex items-center justify-center text-2xl"
          style={{ background: "linear-gradient(135deg, #FF6B6B, #FF69B4)" }}>
          🍓
        </div>
        <div className="w-40 h-14 rounded-b-xl flex items-center justify-center text-2xl -mt-1"
          style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)" }}>
          🎂
        </div>
        {/* Sprinkles */}
        {["top-1 left-3", "top-2 right-4", "top-4 left-10", "bottom-2 right-6"].map((pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} w-2 h-1 rounded-full`}
            style={{ backgroundColor: CONFETTI_COLORS[i * 2] }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Balloon({ color, left, delay }: { color: string; left: number; delay: number }) {
  return (
    <motion.div
      style={{ position: "fixed", left: `${left}%`, bottom: "-60px", zIndex: 1, pointerEvents: "none" }}
      animate={{ y: [0, -(typeof window !== "undefined" ? window.innerHeight + 100 : 900)] }}
      transition={{ duration: 8 + Math.random() * 4, delay, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        animate={{ x: [0, 12, -12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-10 h-12 rounded-full" style={{ backgroundColor: color, opacity: 0.85 }} />
        <div className="w-px h-12 bg-white/30" />
      </motion.div>
    </motion.div>
  );
}

export function Home() {
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBurst(true), 400);
    return () => clearTimeout(t);
  }, []);

  const balloons = [
    { color: "#FF6B6B", left: 5, delay: 0 },
    { color: "#FFD700", left: 15, delay: 1.5 },
    { color: "#00BFFF", left: 85, delay: 0.8 },
    { color: "#FF69B4", left: 92, delay: 2.2 },
    { color: "#ADFF2F", left: 75, delay: 3.5 },
  ];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background overflow-hidden relative">
      <Confetti />

      {balloons.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}

      <AnimatePresence>
        {burst && (
          <>
            <Firework x={15} y={20} delay={0} />
            <Firework x={85} y={15} delay={0.8} />
            <Firework x={50} y={10} delay={1.6} />
            <Firework x={25} y={35} delay={2.4} />
            <Firework x={75} y={30} delay={3.2} />
          </>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 flex flex-col items-center justify-center text-center px-6 max-w-xl w-full gap-8"
      >
        <BirthdayCake />

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-4xl md:text-7xl font-bold text-foreground tracking-widest glow-text uppercase leading-tight"
        >
          Happiest Birthday<br />
          <motion.span
            className="text-primary"
            animate={{ textShadow: ["0 0 20px #C0392B", "0 0 40px #FF6B6B", "0 0 20px #C0392B"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            My Hero
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="relative group w-full max-w-xs"
        >
          <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary opacity-70 blur-lg group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative rounded-2xl overflow-hidden border border-primary/40 glow-box">
            <img
              src={couplePhoto}
              alt="Us together"
              className="w-full object-cover"
              data-testid="img-couple-home"
            />
          </div>
          <motion.div
            className="absolute -top-3 -right-3 text-3xl"
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ❤️
          </motion.div>
          <motion.div
            className="absolute -bottom-3 -left-3 text-2xl"
            animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            🎉
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Link
            href="/gallery"
            className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full uppercase tracking-wider transition-all hover:bg-primary/80 hover:scale-105 glow-box"
            data-testid="link-enter-gallery"
          >
            See Our Memories <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
