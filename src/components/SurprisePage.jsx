import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Home, MailOpen, RotateCcw } from "lucide-react";
import { PinkBowIcon } from "./CuteIcons";

const letterParagraphs = [
  <>Hey you!</>,
  <>
    It&apos;s funny how two people living in completely different parts of the
    world can meet online and somehow become a little part of each other&apos;s
    lives.
  </>,
  <>
    I don&apos;t know everything about you yet, and maybe there are still a
    thousand little things I haven&apos;t discovered. But from what I&apos;ve
    learned so far, you seem like someone with a beautiful, peaceful soul.
  </>,
  <>
    You strike me as a calm and quiet person, someone who enjoys her own little
    world, appreciates peaceful moments, and perhaps prefers a few meaningful
    conversations over a room full of noise. Maybe you&apos;re a little
    introverted, and that&apos;s perfectly okay. There&apos;s something special
    about people who don&apos;t need to be the loudest in the room to have a
    beautiful presence.
  </>,
  <>
    I remember you telling me about your dream of visiting{" "}
    <strong style={{ color: "#be185d" }}>Edinburgh</strong> someday. I genuinely
    hope that one day you get to walk through those beautiful streets, see the
    architecture, enjoy the atmosphere, and experience everything you&apos;ve
    imagined. I hope life takes you to all the places your heart has been
    dreaming about.
  </>,
  <>
    And your favourite colour,{" "}
    <strong style={{ color: "#1b4332" }}>Evergreen</strong>. I think it&apos;s a
    beautiful choice. There&apos;s something timeless about that colour, just
    like the quiet beauty of nature.
  </>,
  <>
    I hope you never feel pressured to become someone you&apos;re not. Keep your
    quiet nature, your little dreams, your unique choices, and that peaceful
    side of you.
  </>,
  <>
    Maybe we met through a screen, but I&apos;m genuinely glad our paths
    crossed.
  </>,
  <>
    <strong style={{ color: "#be185d" }}>One little wish from me:</strong> May
    you always find reasons to smile, courage to chase your dreams, and
    beautiful places waiting for you to discover them.
  </>,
  <>
    And someday, when you&apos;re standing somewhere in Edinburgh, I hope you
    remember that once, a friend from another part of the world wished that
    moment for you.
  </>,
  <strong key="closing" style={{ color: "#831843" }}>
    Stay the way you are. You&apos;re a lovely little story still being written.
    ♡
  </strong>,
];

export default function SurprisePage({ onBackHome }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 sm:px-8 pt-6 pb-16 relative"
      style={{ color: "#5a183b" }}
    >
      {/* Top Heading */}
      <div className="text-center flex flex-col items-center space-y-2 mb-10">
        <div
          className="inline-flex items-center gap-2 bg-white/85 border border-pink-300 px-4 py-1 rounded-full text-xs font-bold shadow-xs"
          style={{ color: "#be185d" }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>A Little Surprise For You</span>
        </div>

        <h1
          className="font-script text-5xl sm:text-7xl leading-none"
          style={{ color: "#5a183b" }}
        >
          A Letter For Vhixent <span style={{ color: "#db2777" }}>♡</span>
        </h1>
      </div>

      {/* Envelope <-> Open Letter Switch */}
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* CLOSED ENVELOPE VIEW */
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-6"
          >
            <motion.button
              whileHover={{ scale: 1.04, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsOpen(true)}
              className="relative w-full max-w-md h-64 sm:h-72 rounded-3xl shadow-2xl shadow-pink-300/60 border-2 cursor-pointer overflow-hidden flex flex-col items-center justify-center group"
              style={{
                background: "linear-gradient(145deg, #fff0f6 0%, #ffd6e7 100%)",
                borderColor: "#f472b6",
              }}
            >
              {/* Envelope Flap Triangle */}
              <div
                className="absolute top-0 left-0 right-0 h-32 sm:h-36 transition-transform duration-300 group-hover:-translate-y-1"
                style={{
                  background: "linear-gradient(180deg, #fbcfe8 0%, #f9a8d4 100%)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Wax Heart Seal */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg shadow-rose-400/50 border-2 border-pink-200 flex items-center justify-center mt-6"
              >
                <Heart className="w-7 h-7 text-white fill-white" />
              </motion.div>

              <p
                className="relative z-10 font-script text-3xl font-bold mt-4"
                style={{ color: "#5a183b" }}
              >
                For Vhixent ♡
              </p>
              <p
                className="relative z-10 text-xs font-bold uppercase tracking-widest mt-1"
                style={{ color: "#be185d" }}
              >
                Tap to open letter
              </p>
            </motion.button>
          </motion.div>
        ) : (
          /* OPENED SCRAPBOOK LETTER VIEW */
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
            className="relative max-w-2xl mx-auto"
          >
            {/* Washi Tape Accents */}
            <div className="w-24 h-6 bg-pink-300/80 -rotate-12 absolute -top-3 left-6 z-20 rounded-xs shadow-xs" />
            <div className="w-20 h-6 bg-emerald-300/70 rotate-12 absolute -bottom-3 right-6 z-20 rounded-xs shadow-xs" />

            {/* Pink Bow on Top Right */}
            <PinkBowIcon className="w-16 h-16 absolute -top-8 -right-4 sm:-right-6 z-20 drop-shadow-md" />

            {/* Letter Paper */}
            <div
              style={{
                backgroundColor: "#fffaf7",
                borderColor: "#f472b6",
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 31px, rgba(244, 114, 182, 0.16) 31px, rgba(244, 114, 182, 0.16) 32px)",
              }}
              className="relative rounded-3xl border-2 p-7 sm:p-12 shadow-2xl shadow-pink-300/50"
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#fce7f3", color: "#be185d" }}
                >
                  <MailOpen className="w-3.5 h-3.5" />
                  Read Slowly ♡
                </span>
                <Heart className="w-5 h-5 text-pink-500 fill-pink-400" />
              </div>

              {/* Letter Title */}
              <h2
                className="font-script text-4xl sm:text-5xl font-bold mb-6"
                style={{ color: "#be185d" }}
              >
                To the girl with a quiet soul ♡
              </h2>

              {/* Letter Body */}
              <div
                className="space-y-5 text-base sm:text-lg leading-8 font-medium"
                style={{ color: "#4a1533" }}
              >
                {letterParagraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Sign-off */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="mt-10 pt-4 border-t border-pink-200/80 text-right"
              >
                <p className="text-sm font-semibold" style={{ color: "#831843" }}>
                  With warm wishes,
                </p>
                <p
                  className="font-script text-3xl sm:text-4xl font-bold mt-1"
                  style={{ color: "#be185d" }}
                >
                  Your friend, from India 🇮🇳
                </p>
              </motion.div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsOpen(false)}
                style={{
                  backgroundColor: "#fff5f8",
                  borderColor: "#f472b6",
                  color: "#5a183b",
                }}
                className="border-2 font-bold px-6 py-2.5 rounded-full shadow-sm flex items-center gap-2 cursor-pointer text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                Close Envelope
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={onBackHome}
                className="bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold px-7 py-2.5 rounded-full shadow-md shadow-pink-400/40 flex items-center gap-2 cursor-pointer text-sm"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}