import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Home } from "lucide-react";

export function Message() {
  return (
    <div className="min-h-[100dvh] w-full bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Arc reactor pulse background */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full bg-accent/5 blur-[100px] z-0 pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 max-w-3xl w-full bg-card/40 backdrop-blur-md p-10 md:p-16 rounded-3xl glow-border text-center relative border border-primary/20"
      >
        <motion.div 
          className="absolute -top-8 left-1/2 -translate-x-1/2 bg-background p-4 rounded-full border border-primary glow-box"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
        >
          <Heart className="w-8 h-8 text-primary fill-primary" />
        </motion.div>

        <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-secondary mb-8 glow-text">
          To My Hero
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 2 }}
          className="space-y-6 text-lg md:text-xl leading-relaxed text-foreground/90 font-serif"
        >
          <p>
            On this special day, I want you to know that you inspire me every single day.
          </p>
          <p>
            Just like Iron Man, you face every challenge with strength, courage, and an undeniable heart. Your brilliance is matched only by your kindness.
          </p>
          <p className="font-bold text-accent text-2xl pt-4 uppercase tracking-widest font-sans">
            Happy Birthday!
          </p>
          <p className="text-primary italic">
            You are my favorite superhero.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-12 flex justify-center"
        >
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest text-sm border-b border-transparent hover:border-accent pb-1">
            <Home className="w-4 h-4" /> Reboot System
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
