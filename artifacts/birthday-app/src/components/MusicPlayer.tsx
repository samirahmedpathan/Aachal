import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Square } from "lucide-react";

const NOTES: Record<string, number> = {
  G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99,
};

// Happy Birthday to You — full melody
const MELODY: { note: string | null; beats: number }[] = [
  // "Hap-py birth-day to you"
  { note: "G4", beats: 0.75 }, { note: "G4", beats: 0.25 },
  { note: "A4", beats: 1 },   { note: "G4", beats: 1 },
  { note: "C5", beats: 1 },   { note: "B4", beats: 2 },
  { note: null,  beats: 0.5 },
  // "Hap-py birth-day to you"
  { note: "G4", beats: 0.75 }, { note: "G4", beats: 0.25 },
  { note: "A4", beats: 1 },   { note: "G4", beats: 1 },
  { note: "D5", beats: 1 },   { note: "C5", beats: 2 },
  { note: null,  beats: 0.5 },
  // "Hap-py birth-day dear [love]"
  { note: "G4", beats: 0.75 }, { note: "G4", beats: 0.25 },
  { note: "G5", beats: 1 },   { note: "E5", beats: 1 },
  { note: "C5", beats: 1 },   { note: "B4", beats: 1 },
  { note: "A4", beats: 2 },
  { note: null,  beats: 0.5 },
  // "Hap-py birth-day to you"
  { note: "F5", beats: 0.75 }, { note: "F5", beats: 0.25 },
  { note: "E5", beats: 1 },   { note: "C5", beats: 1 },
  { note: "D5", beats: 1 },   { note: "C5", beats: 3 },
  { note: null,  beats: 2 },  // pause before repeat
];

const BPM = 112;
const BEAT = 60 / BPM;

function playMelody(ctx: AudioContext, masterGain: GainNode, startTime: number) {
  let t = startTime;

  MELODY.forEach(({ note, beats }) => {
    const duration = beats * BEAT;

    if (note && NOTES[note]) {
      const freq = NOTES[note];

      // Main oscillator (sine — warm tone)
      const osc1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.value = freq;
      g1.gain.setValueAtTime(0, t);
      g1.gain.linearRampToValueAtTime(0.38, t + 0.02);
      g1.gain.setValueAtTime(0.28, t + duration * 0.5);
      g1.gain.linearRampToValueAtTime(0, t + duration * 0.92);
      osc1.connect(g1);
      g1.connect(masterGain);
      osc1.start(t);
      osc1.stop(t + duration);

      // Overtone oscillator (triangle — slight brightness)
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = "triangle";
      osc2.frequency.value = freq * 2;
      g2.gain.setValueAtTime(0, t);
      g2.gain.linearRampToValueAtTime(0.10, t + 0.02);
      g2.gain.linearRampToValueAtTime(0, t + duration * 0.7);
      osc2.connect(g2);
      g2.connect(masterGain);
      osc2.start(t);
      osc2.stop(t + duration);
    }

    t += duration;
  });

  return t; // return end time so we can loop
}

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nextStartRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const totalBeats = MELODY.reduce((s, n) => s + n.beats, 0);
  const totalSeconds = totalBeats * BEAT;

  const scheduleNext = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    // if we're within 0.3s of the end, schedule next loop
    if (ctx.currentTime >= nextStartRef.current - 0.3) {
      nextStartRef.current = Math.max(nextStartRef.current, ctx.currentTime);
      playMelody(ctx, master, nextStartRef.current);
      nextStartRef.current += totalSeconds;
    }
    rafRef.current = requestAnimationFrame(scheduleNext);
  }, [totalSeconds]);

  const start = useCallback(async () => {
    const ctx = new AudioContext();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);
    masterRef.current = master;

    nextStartRef.current = ctx.currentTime + 0.05;
    playMelody(ctx, master, nextStartRef.current);
    nextStartRef.current += totalSeconds;

    rafRef.current = requestAnimationFrame(scheduleNext);
    setPlaying(true);
  }, [scheduleNext, totalSeconds]);

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    ctxRef.current?.close();
    ctxRef.current = null;
    masterRef.current = null;
    setPlaying(false);
  }, []);

  const toggle = () => {
    if (playing) stop(); else start();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {!playing && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="text-xs bg-card/90 backdrop-blur px-3 py-1.5 rounded-full border border-primary/30 text-muted-foreground whitespace-nowrap shadow-lg"
          >
            🎂 Play Happy Birthday!
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        data-testid="button-music-toggle"
        title={playing ? "Stop song" : "Play Happy Birthday"}
        className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl border border-primary/40 glow-box relative overflow-hidden cursor-pointer"
      >
        {playing && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/40"
              animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: (BEAT * 2), repeat: Infinity }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-yellow-400/20"
              animate={{ scale: [1, 2.5, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: (BEAT * 2), repeat: Infinity, delay: BEAT }}
            />
          </>
        )}
        {playing ? (
          <Square className="w-6 h-6 relative z-10 fill-current" />
        ) : (
          <Music className="w-7 h-7 relative z-10" />
        )}
      </motion.button>

      {playing && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground text-right"
        >
          🎶 Happy Birthday!
        </motion.p>
      )}
    </motion.div>
  );
}
