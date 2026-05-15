import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, VolumeX, Volume2 } from "lucide-react";

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("https://assets.mixkit.co/music/preview/mixkit-love-romantic-piano-574.mp3");
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    const timer = setTimeout(() => setVisible(true), 1500);
    return () => {
      clearTimeout(timer);
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started) {
      audio.play().catch(() => {});
      setStarted(true);
      setPlaying(true);
    } else if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2"
        >
          {!started && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-muted-foreground bg-card/80 backdrop-blur px-3 py-1 rounded-full border border-primary/20 whitespace-nowrap"
            >
              Play a love song
            </motion.p>
          )}
          <motion.button
            onClick={toggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-music-toggle"
            className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg glow-box border border-primary/40 relative overflow-hidden"
          >
            {playing && (
              <motion.span
                className="absolute inset-0 rounded-full bg-primary/30"
                animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
            {playing ? (
              <Volume2 className="w-6 h-6 relative z-10" />
            ) : started ? (
              <VolumeX className="w-6 h-6 relative z-10" />
            ) : (
              <Music className="w-6 h-6 relative z-10" />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
