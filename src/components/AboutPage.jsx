import { motion } from "framer-motion";
import {
  ArrowLeft, Home, Crown, User, Cake, MapPin, Palette,
  Send, Sparkles, Image as ImageIcon, ArrowRight
} from "lucide-react";
import { PinkBowIcon } from "./CuteIcons";

const quickInfo = [
  { icon: Crown, label: "Name", value: "Vhixent" },
  { icon: User, label: "Nickname", value: "Cutie" },
  { icon: Cake, label: "Birthday", value: "August 27" },
  { icon: MapPin, label: "Country", value: "Philippines 🇵🇭" },
  { icon: Palette, label: "Favourite Colour", value: "Evergreen 💚" },
];

const personalityTraits = [
  "Kind", "Funny", "Smart",
  "Cute", "Creative", "Caring",
  "Dreamer", "Calm", "Special ♡",
];

export default function AboutPage({
  photo,
  onBackHome,
  onGoToGallery,
  quickFacts = [],
  onSelectFact,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-8 pt-4 pb-16 relative"
      style={{ color: "#5a183b" }}
    >
      {/* Mobile Back Home Pill */}
      <div className="md:hidden mb-4">
        <button
          onClick={onBackHome}
          style={{ color: "#5a183b", backgroundColor: "#fff0f6" }}
          className="inline-flex items-center gap-1.5 border border-pink-300 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back Home
        </button>
      </div>

      {/* Top Hero Section: Polaroid + About Her Intro */}
      <div className="grid md:grid-cols-2 gap-10 items-center my-4 sm:my-8">
        {/* Left: Layered Scrapbook Polaroid */}
        <div className="relative flex justify-center items-center py-6">
          <div className="hidden sm:block absolute w-64 h-72 bg-white/85 rounded-sm shadow-md rotate-6 translate-x-5 translate-y-2 border border-pink-200" />

          <motion.div
            whileHover={{ rotate: -2, scale: 1.02 }}
            className="relative z-10 w-64 sm:w-72 bg-white p-3.5 pb-10 shadow-xl shadow-pink-300/60 rounded-sm -rotate-6 border border-pink-200"
          >
            <Crown className="w-7 h-7 text-pink-600 absolute -top-7 left-6 -rotate-12" />
            <div className="w-16 h-5 bg-pink-300/75 -rotate-45 absolute -top-1 -left-4 rounded-xs" />

            <img
              src={photo}
              alt="Vhixent"
              className="w-full h-64 object-cover object-top"
            />
            <p
              className="font-script text-2xl text-center mt-3"
              style={{ color: "#5a183b" }}
            >
              Just a girl... ♡
            </p>

            <PinkBowIcon className="w-16 h-16 absolute -bottom-6 -left-6 drop-shadow-md" />

            <div className="sm:hidden absolute -bottom-4 -right-4 bg-pink-100 border border-pink-300 px-3 py-2 rounded-xl shadow-md rotate-3 max-w-[140px]">
              <p
                className="font-script text-sm leading-tight text-center"
                style={{ color: "#5a183b" }}
              >
                A girl with a beautiful heart ♡
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Heading + Sweet Bio */}
        <div className="text-center flex flex-col items-center space-y-4 relative">
          <Sparkles className="w-5 h-5 text-pink-500 absolute -top-4 right-8 animate-pulse hidden sm:block" />

          <h1
            className="font-script text-5xl sm:text-7xl leading-none"
            style={{ color: "#5a183b" }}
          >
            About Her <span style={{ color: "#db2777" }}>♡</span>
          </h1>

          <div className="relative inline-block">
            <p
              className="font-script text-2xl sm:text-3xl font-bold"
              style={{ color: "#be185d" }}
            >
              Know my favourite human better... ♡
            </p>
            <div className="h-0.5 w-44 bg-gradient-to-r from-transparent via-pink-500 to-transparent mx-auto mt-1" />
          </div>

          <p
            className="text-base sm:text-lg max-w-md leading-relaxed font-semibold pt-2"
            style={{ color: "#5a183b" }}
          >
            She&apos;s kind, caring, and full of dreams.
            <br />
            A girl who turns ordinary days into something special.
            <br />
            And yes... she&apos;s absolutely amazing! ♡
          </p>

          <Send className="w-5 h-5 text-pink-600/80 rotate-12 hidden sm:block self-end mr-8" />
        </div>
      </div>

      {/* Middle Row: Quick Info + Her Personality */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {/* Quick Info Card */}
        <motion.div
          whileHover={{ y: -3 }}
          style={{ backgroundColor: "#fff5f8", borderColor: "#f472b6" }}
          className="border-2 rounded-3xl p-6 shadow-lg shadow-pink-300/40"
        >
          <h2
            className="font-script text-3xl text-center font-bold mb-5"
            style={{ color: "#be185d" }}
          >
            ♡ Quick Info ♡
          </h2>
          <div className="space-y-3 text-sm sm:text-base">
            {quickInfo.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="grid grid-cols-[24px_130px_12px_1fr] items-center gap-2"
                  style={{ color: "#5a183b" }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#db2777" }} />
                  <span className="font-semibold" style={{ color: "#831843" }}>
                    {item.label}
                  </span>
                  <span className="font-bold" style={{ color: "#db2777" }}>
                    :
                  </span>
                  <span className="font-bold" style={{ color: "#5a183b" }}>
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Her Personality Card */}
        <motion.div
          whileHover={{ y: -3 }}
          style={{ backgroundColor: "#fff5f8", borderColor: "#f472b6" }}
          className="border-2 rounded-3xl p-6 shadow-lg shadow-pink-300/40 flex flex-col justify-center"
        >
          <h2
            className="font-script text-3xl text-center font-bold mb-5"
            style={{ color: "#be185d" }}
          >
            ♡ Her Personality ♡
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {personalityTraits.map((trait, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.07 }}
                style={{
                  backgroundColor: "#fbcfe8",
                  color: "#5a183b",
                  borderColor: "#f472b6",
                }}
                className="border font-bold text-xs sm:text-sm py-2 px-3 rounded-full text-center shadow-xs"
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Little Things About Her + Three Words Card */}
      <div className="grid lg:grid-cols-[1fr_250px] gap-6 mt-8 items-center">
        {/* Little Things Scrapbook Strip */}
        <div
          style={{ backgroundColor: "#fff5f8", borderColor: "#f472b6" }}
          className="relative border-2 rounded-2xl p-6 shadow-lg shadow-pink-300/40"
        >
          <div className="w-20 h-5 bg-pink-300/80 -rotate-12 absolute -top-2.5 left-4 rounded-xs" />
          <div className="w-16 h-5 bg-pink-300/80 -rotate-45 absolute -bottom-2 right-4 rounded-xs" />

          <h2
            className="font-script text-3xl text-center font-bold mb-5"
            style={{ color: "#be185d" }}
          >
            Little Things About Her ♡
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <motion.button
                  key={fact.id}
                  whileHover={{ y: -5, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectFact && onSelectFact(fact.id)}
                  style={{
                    backgroundColor: "#fce7f3",
                    borderColor: "#f9a8d4",
                    color: "#5a183b",
                  }}
                  className="group border rounded-2xl p-3 text-center flex flex-col items-center justify-center gap-1 shadow-xs cursor-pointer transition"
                >
                  <div className="mb-0.5 group-hover:scale-110 transition">
                    <Icon className="w-9 h-9" />
                  </div>
                  <p
                    className="text-[11px] font-semibold leading-tight"
                    style={{ color: "#831843" }}
                  >
                    {fact.label}
                  </p>
                  <p
                    className="text-xs font-bold leading-snug"
                    style={{ color: "#5a183b" }}
                  >
                    {fact.value}
                  </p>
                  <span
                    className="text-[10px] font-bold mt-0.5"
                    style={{ color: "#db2777" }}
                  >
                    Tap to open ♡
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Three Words Sticker Card */}
        <motion.div
          whileHover={{ rotate: 1, scale: 1.03 }}
          style={{ backgroundColor: "#fff5f8", borderColor: "#f472b6" }}
          className="relative border-2 rounded-[2rem] p-6 text-center shadow-lg shadow-pink-300/50"
        >
          <PinkBowIcon className="w-12 h-12 absolute -top-6 left-1/2 -translate-x-1/2" />
          <p className="text-sm font-bold mt-2" style={{ color: "#5a183b" }}>
            Three Words <br /> That Describe Her:
          </p>
          <p
            className="font-script text-2xl font-bold mt-2"
            style={{ color: "#be185d" }}
          >
            Kind • Calm • Unique ♡
          </p>
        </motion.div>
      </div>

      {/* Bottom Quote Banner */}
      <div className="mt-10 flex justify-center">
        <div
          style={{ backgroundColor: "#fff5f8", borderColor: "#f472b6" }}
          className="border-2 px-6 sm:px-10 py-3.5 rounded-full shadow-md text-center"
        >
          <p
            className="text-sm sm:text-base font-bold italic"
            style={{ color: "#5a183b" }}
          >
            &ldquo;You&apos;re a little bit of an introvert, I guess — and such a calm, peaceful person to be around. ♡&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom Navigation Buttons: Back to Home + Go to Gallery */}
      <div className="mt-7 flex flex-wrap justify-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBackHome}
          style={{
            backgroundColor: "#fff5f8",
            borderColor: "#f472b6",
            color: "#5a183b",
          }}
          className="border-2 font-bold px-6 py-2.5 rounded-full shadow-sm flex items-center gap-2 cursor-pointer text-sm"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onGoToGallery}
          className="bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold px-7 py-2.5 rounded-full shadow-md shadow-pink-400/40 flex items-center gap-2 cursor-pointer text-sm"
        >
          <ImageIcon className="w-4 h-4" />
          Go to Gallery
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}