import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Home } from "lucide-react";

export function Message() {
  return (
    <div className="min-h-[100dvh] w-full bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full bg-accent/5 blur-[100px] z-0 pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 max-w-3xl w-full bg-card/40 backdrop-blur-md px-8 py-14 md:px-16 md:py-20 rounded-3xl glow-border text-center relative border border-primary/20"
      >
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 bg-background p-4 rounded-full border border-primary glow-box"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        >
          <Heart className="w-8 h-8 text-primary fill-primary" />
        </motion.div>

        <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-secondary mb-10 glow-text">
          A Special Note
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 2 }}
          className="space-y-6 text-base md:text-lg leading-relaxed text-foreground/90 font-serif text-left"
        >
          <p>
            On this special day, I just want you to know how much you mean to me.
          </p>
          <p>
            No matter what life throws at you, you face every challenge with strength, courage, and the most beautiful heart. Loving you has been one of the happiest feelings of my life, and every moment with you becomes a memory I never want to lose.
          </p>
          <p>
            Being with you feels like peace, comfort, and happiness all at once. You are not just someone I love — you are my safe place, my favourite person, and one of the best parts of my life.
          </p>

          <p className="text-center font-bold text-secondary text-xl md:text-2xl pt-2 tracking-wide font-sans">
            Happy Birthday, my love.
          </p>

          <p>
            I hope this year brings you endless happiness, success, and every little thing your heart wishes for. And no matter where life takes us, you will always have a special place in my heart.
          </p>

          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="text-center text-2xl md:text-3xl font-bold text-primary pt-4 tracking-wider font-sans"
          >
            I LOVE YOU. ❤️
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest text-sm border-b border-transparent hover:border-accent pb-1"
            data-testid="link-home"
          >
            <Home className="w-4 h-4" /> Back to the Beginning
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
