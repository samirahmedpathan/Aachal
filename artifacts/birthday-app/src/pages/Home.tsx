import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Zap } from "lucide-react";

export function Home() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background overflow-hidden relative">
      {/* Particle background effect */}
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
            style={{
              width: "4px",
              height: "4px",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl"
      >
        <motion.div 
          className="mb-8 p-4 rounded-full glow-border"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <Zap size={64} className="text-accent" />
        </motion.div>
        
        <h1 className="text-4xl md:text-7xl font-bold mb-6 text-foreground tracking-widest glow-text uppercase">
          Happiest Birthday<br/>
          <span className="text-primary">My Hero</span>
        </h1>

        <div className="w-full max-w-md aspect-video mb-12 relative glow-box rounded-xl overflow-hidden bg-card/50 flex items-center justify-center border border-primary/30">
          <p className="text-muted-foreground uppercase tracking-widest">Initializing Arc Reactor...</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Link href="/gallery" className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full uppercase tracking-wider transition-all hover:bg-primary/80 hover:glow-box">
            Enter Armory <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
