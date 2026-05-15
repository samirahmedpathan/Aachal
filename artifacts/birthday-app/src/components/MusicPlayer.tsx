import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, VolumeX, Volume2 } from "lucide-react";

const SOURCES = [
  "https://assets.mixkit.co/music/preview/mixkit-love-romantic-piano-574.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-a-very-happy-christmas-897.mp3",
];

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.5;

    let sourceIndex = 0;
    const tryNext = () => {
      if (sourceIndex >= SOURCES.length) {
        setError(true);
        return;
      }
      audio.src = SOURCES[sourceIndex++];
      audio.load();
    };

    audio.addEventListener("error", tryNext);
    tryNext();
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener("error", tryNext);
      audio.src = "";
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || error) return;
    if (!started || audio.paused) {
      try {
        await audio.play();
        setStarted(true);
        setPlaying(true);
      } catch {
        setError(true);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {!started && !error && (
          <motion.p
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="text-xs bg-card/90 backdrop-blur px-3 py-1.5 rounded-full border border-primary/30 text-muted-foreground whitespace-nowrap shadow-lg"
          >
            ♪ Play a love song
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        data-testid="button-music-toggle"
        title={error ? "Music unavailable" : playing ? "Pause song" : "Play love song"}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl border relative overflow-hidden
          ${error ? "bg-muted border-muted-foreground/20 cursor-not-allowed" : "bg-primary text-primary-foreground border-primary/40 glow-box cursor-pointer"}`}
      >
        {playing && !error && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/40"
              animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/20"
              animate={{ scale: [1, 2.4, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
            />
          </>
        )}
        {error ? (
          <VolumeX className="w-6 h-6 relative z-10 text-muted-foreground" />
        ) : playing ? (
          <Volume2 className="w-7 h-7 relative z-10" />
        ) : (
          <Music className="w-7 h-7 relative z-10" />
        )}
      </motion.button>
    </motion.div>
  );
}
