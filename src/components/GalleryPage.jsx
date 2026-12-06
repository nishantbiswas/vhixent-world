import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Sparkles, X, ChevronLeft, ChevronRight, Heart, Camera
} from "lucide-react";
import { PinkBowIcon } from "./CuteIcons";
import photo5 from "../assets/photo5.jpeg";
import photo6 from "../assets/photo6.jpeg";
import flo1 from "../assets/flo1.jpeg";
import flo2 from "../assets/flo2.jpeg";
import sky1 from "../assets/sky1.jpeg";
import sky2 from "../assets/sky2.jpeg";

const categories = [
  "All ♡",
  "Vhixent",
  "Creativity",
  "Flowers",
  "Sky",
  "Evergreen",
  "Edinburgh",
];

export default function GalleryPage({ photo, onBackAbout, onNext }) {
  const [activeCategory, setActiveCategory] = useState("All ♡");
  const [selectedIdx, setSelectedIdx] = useState(null);

  const galleryItems = [
    // Vhixent
    {
      id: 1,
      src: photo,
      caption: "My favourite human ♡",
      category: "Vhixent",
      rotate: "-rotate-2",
    },

    // Creativity (Your local photo5.jpeg & photo6.jpeg)
    {
      id: 2,
      src: photo5,
      caption: "Her creative side ✨",
      category: "Creativity",
      rotate: "rotate-2",
    },
    {
      id: 3,
      src: photo6,
      caption: "Little masterpiece ♡",
      category: "Creativity",
      rotate: "-rotate-1",
    },

    // Flowers (Your local flo1 & flo2 + European blooms)
    {
      id: 4,
      src: flo1,
      caption: "Pretty little blooms 🌸",
      category: "Flowers",
      rotate: "-rotate-2",
    },
    {
      id: 5,
      src: flo2,
      caption: "Soft floral calm 🌷",
      category: "Flowers",
      rotate: "rotate-2",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=80",
      caption: "European spring blooms 🌸",
      category: "Flowers",
      rotate: "rotate-1",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=700&q=80",
      caption: "Colourful tulip field 🌷",
      category: "Flowers",
      rotate: "-rotate-2",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=700&q=80",
      caption: "Soft pastel roses 🌹",
      category: "Flowers",
      rotate: "rotate-2",
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=700&q=80",
      caption: "Calm garden happiness 🌼",
      category: "Flowers",
      rotate: "-rotate-1",
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=700&q=80",
      caption: "Dreamy lavender fields 💜",
      category: "Flowers",
      rotate: "rotate-1",
    },

    // Sky (Your local sky1 & sky2 + Real European skies & sunsets)
    {
      id: 11,
      src: sky1,
      caption: "Dreamy sky views ☁️",
      category: "Sky",
      rotate: "rotate-2",
    },
    {
      id: 12,
      src: sky2,
      caption: "Peaceful evening sky 🌅",
      category: "Sky",
      rotate: "-rotate-1",
    },
    {
      id: 13,
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80",
      caption: "Soft evening horizon 🌅",
      category: "Sky",
      rotate: "-rotate-2",
    },
    {
      id: 14,
      src: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=700&q=80",
      caption: "Golden hour sunset sky 🌇",
      category: "Sky",
      rotate: "rotate-2",
    },
    {
      id: 15,
      src: "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=700&q=80",
      caption: "Calm European blue sky ☁️",
      category: "Sky",
      rotate: "-rotate-1",
    },
    {
      id: 16,
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80",
      caption: "Warm countryside sunset ✨",
      category: "Sky",
      rotate: "rotate-1",
    },

    // Evergreen (Pure evergreen aesthetic)
    {
      id: 17,
      src: "https://images.unsplash.com/photo-1511497584788-876760111969?w=700&q=80",
      caption: "Misty evergreen pines 🌲",
      category: "Evergreen",
      rotate: "-rotate-2",
    },
    {
      id: 18,
      src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=80",
      caption: "Peaceful evergreen woods 🌿",
      category: "Evergreen",
      rotate: "rotate-2",
    },
    {
      id: 19,
      src: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=700&q=80",
      caption: "Deep forest calm 💚",
      category: "Evergreen",
      rotate: "-rotate-1",
    },
    {
      id: 20,
      src: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=700&q=80",
      caption: "Timeless evergreen shade 🍃",
      category: "Evergreen",
      rotate: "rotate-1",
    },

    // Edinburgh
    {
      id: 21,
      src: "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=700&q=80",
      caption: "Dreaming of Edinburgh 🏰",
      category: "Edinburgh",
      rotate: "-rotate-2",
    },
    {
      id: 22,
      src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&q=80",
      caption: "Cozy Edinburgh streets ✨",
      category: "Edinburgh",
      rotate: "rotate-2",
    },
  ];

  const filteredItems =
    activeCategory === "All ♡"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-16 relative"
      style={{ color: "#5a183b" }}
    >
      {/* Header */}
      <div className="text-center flex flex-col items-center space-y-3 mb-8 relative">
        <div
          className="inline-flex items-center gap-2 bg-white/80 border border-pink-300 px-4 py-1 rounded-full text-xs font-bold shadow-xs"
          style={{ color: "#be185d" }}
        >
          <Camera className="w-3.5 h-3.5" />
          <span>Little Polaroid Wall</span>
        </div>

        <h1 className="font-script text-5xl sm:text-7xl leading-none" style={{ color: "#5a183b" }}>
          Her Gallery <span style={{ color: "#db2777" }}>♡</span>
        </h1>

        <p className="font-script text-2xl sm:text-3xl font-bold" style={{ color: "#be185d" }}>
          Pretty moments, dreamy skies, blooms &amp; evergreen vibes... ♡
        </p>

        <Sparkles className="w-5 h-5 text-pink-500 absolute top-2 right-10 animate-pulse hidden md:block" />
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIdx(null);
              }}
              style={{
                backgroundColor: isActive ? "#db2777" : "#fff5f8",
                color: isActive ? "#ffffff" : "#5a183b",
                borderColor: "#f472b6",
              }}
              className="border-2 px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer hover:scale-105"
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04, rotate: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedIdx(idx)}
            className={`relative bg-white p-3.5 pb-8 rounded-sm shadow-xl shadow-pink-300/50 border border-pink-200 cursor-pointer ${item.rotate}`}
          >
            {/* Washi Tape Accent */}
            <div className="w-20 h-5 bg-pink-300/70 -rotate-3 absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-xs" />

            {/* Pink Bow on her own photo */}
            {item.category === "Vhixent" && (
              <PinkBowIcon className="w-14 h-14 absolute -top-6 -right-4 drop-shadow-md z-10" />
            )}

            <div className="overflow-hidden rounded-xs bg-pink-50">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-64 object-cover object-top hover:scale-105 transition duration-500"
              />
            </div>

            <div className="mt-4 flex items-center justify-between px-1">
              <p className="font-script text-2xl font-bold" style={{ color: "#5a183b" }}>
                {item.caption}
              </p>
              <Heart className="w-4 h-4 text-pink-500 fill-pink-400 shrink-0" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Navigation Buttons */}
      <div className="mt-14 flex flex-wrap justify-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBackAbout}
          style={{
            backgroundColor: "#fff5f8",
            borderColor: "#f472b6",
            color: "#5a183b",
          }}
          className="border-2 font-bold px-6 py-2.5 rounded-full shadow-sm flex items-center gap-2 cursor-pointer text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to About
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold px-8 py-2.5 rounded-full shadow-md shadow-pink-400/40 flex items-center gap-2 cursor-pointer text-sm"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Fullscreen Lightbox Popup */}
      <AnimatePresence>
        {selectedIdx !== null && filteredItems[selectedIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-pink-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white p-4 pb-6 rounded-2xl max-w-lg w-full shadow-2xl border-2 border-pink-200"
            >
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-pink-600"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={filteredItems[selectedIdx].src}
                alt={filteredItems[selectedIdx].caption}
                className="w-full max-h-[65vh] object-cover object-top rounded-xl"
              />

              <div className="mt-4 flex items-center justify-between px-2">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center cursor-pointer"
                  style={{ color: "#5a183b" }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <p className="font-script text-2xl sm:text-3xl font-bold text-center" style={{ color: "#5a183b" }}>
                  {filteredItems[selectedIdx].caption}
                </p>

                <button
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center cursor-pointer"
                  style={{ color: "#5a183b" }}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}