import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Video, ImageIcon } from "lucide-react";
import firstPhotoPath from "@assets/IMG_20260515_224817_189_1778865679746.jpg";

export function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground py-12 px-4 md:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto flex flex-col gap-12"
      >
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <Link href="/" className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 uppercase tracking-widest text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Terminal
          </Link>
          <h2 className="text-2xl font-bold uppercase tracking-widest text-secondary glow-text">Stark Industries Archives</h2>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-video bg-card/30 rounded-xl glow-border border border-muted flex items-center justify-center group overflow-hidden relative">
              <ImageIcon className="text-muted-foreground/50 w-12 h-12" />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <p className="uppercase tracking-widest font-bold text-primary-foreground">Archive {i}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col items-center gap-4">
          <h3 className="text-xl uppercase tracking-widest text-secondary font-bold glow-text">A Special Memory</h3>
          <div className="relative group max-w-sm w-full">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden border border-primary/40 glow-box">
              <img
                src={firstPhotoPath}
                alt="First photo"
                className="w-full object-cover"
                data-testid="img-first-photo"
              />
            </div>
          </div>
          <p className="text-center text-muted-foreground italic text-lg tracking-wide max-w-sm">
            "This was the first picture I took of yours."
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="w-full flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <Video className="text-accent w-6 h-6" />
            <h3 className="text-xl uppercase tracking-widest text-accent font-bold">Tribute Sequence</h3>
          </div>
          <div className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden glow-box">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/LoH0dOyyGx8"
              title="Iron Man Tribute"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center pt-8">
          <Link href="/message" className="group flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-accent text-accent font-bold rounded-full uppercase tracking-wider transition-all hover:bg-accent/20 glow-box">
            Decrypt Final Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
