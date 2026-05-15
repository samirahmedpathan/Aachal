import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";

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
  {
    src: couplePhoto,
    caption: "The day it all began — and I knew you were my favorite person",
    alt: "Us together",
  },
  {
    src: mirrorSelfie,
    caption: "Even when you're just being you, you take my breath away",
    alt: "Mirror selfie",
  },
  {
    src: kurtaSitting1,
    caption: "Somewhere between hello and forever, I fell for you",
    alt: "Sitting outside",
  },
  {
    src: kurtaSitting2,
    caption: "My favorite view in the whole world",
    alt: "Close up sitting",
  },
  {
    src: handsClassped,
    caption: "These hands hold all my favorite moments",
    alt: "Hands",
  },
  {
    src: shadowsTogether,
    caption: "Even our shadows are inseparable",
    alt: "Shadows together",
  },
  {
    src: bwFeet,
    caption: "Side by side, just the way I like it",
    alt: "Feet together",
  },
  {
    src: handsHeart,
    caption: "Where you are is where I want to be",
    alt: "Hands with hearts",
  },
  {
    src: kodakFlex,
    caption: "Strong, cute, and all mine",
    alt: "Kodak style flex",
  },
  {
    src: firstPhoto,
    caption: "This was the first picture I took of yours",
    alt: "First photo",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export function Gallery() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground py-12 px-4 md:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto flex flex-col gap-14"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <Link
            href="/"
            className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 uppercase tracking-widest text-sm"
            data-testid="link-back"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h2 className="text-2xl font-bold uppercase tracking-widest text-secondary glow-text">
            Our Gallery
          </h2>
        </motion.div>

        {/* Photo Grid */}
        <div className="columns-1 sm:columns-2 gap-6 space-y-6">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="break-inside-avoid flex flex-col gap-2"
              data-testid={`photo-card-${i}`}
            >
              <div className="relative group rounded-2xl overflow-hidden border border-primary/30 glow-box">
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-primary/40 via-accent/20 to-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full object-cover rounded-2xl relative z-10"
                />
              </div>
              <p className="text-center text-muted-foreground italic text-sm tracking-wide px-2">
                "{photo.caption}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Life quote + Video */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-6 pt-4">
          <p className="text-center text-2xl md:text-3xl font-bold text-secondary glow-text italic tracking-wide max-w-xl">
            "Life is so good when you're with me"
          </p>
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden glow-box border border-accent/40">
            <video
              src={birthdayVideo}
              controls
              className="w-full"
              data-testid="video-birthday"
            />
          </div>
        </motion.div>

        {/* Next: Message */}
        <motion.div variants={itemVariants} className="flex justify-center pb-8">
          <Link
            href="/message"
            className="group flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-accent text-accent font-bold rounded-full uppercase tracking-wider transition-all hover:bg-accent/20 glow-box"
            data-testid="link-message"
          >
            Read Final Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
