import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Zap } from "lucide-react";
import couplePhoto from "@assets/IMG_20260515_224724_868_1778865834882.jpg";

export function Home() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1000),
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ width: "4px", height: "4px" }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 flex flex-col items-center justify-center text-center px-6 max-w-xl w-full"
      >
        <motion.div
          className="mb-6 p-4 rounded-full glow-border"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <Zap size={48} className="text-accent" />
        </motion.div>

        <h1 className="text-4xl md:text-7xl font-bold mb-8 text-foreground tracking-widest glow-text uppercase">
          Happiest Birthday<br />
          <span className="text-primary">My Hero</span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="relative group w-full max-w-sm mb-10"
        >
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative rounded-2xl overflow-hidden border border-primary/40 glow-box">
            <img
              src={couplePhoto}
              alt="Us together"
              className="w-full object-cover"
              data-testid="img-couple-home"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Link
            href="/gallery"
            className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full uppercase tracking-wider transition-all hover:bg-primary/80 hover:glow-box"
            data-testid="link-enter-gallery"
          >
            Enter Armory <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
