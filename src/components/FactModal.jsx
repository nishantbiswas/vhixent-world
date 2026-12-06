import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, Sparkles, Music, Heart, Cake } from "lucide-react";

const chopSueyPhotos = [
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&q=80",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80",
  "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700&q=80",
  "https://images.unsplash.com/photo-1552611052-33e04de081de?w=700&q=80",
  "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700&q=80",
];

const edinburghPhotos = [
  "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=700&q=80",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&q=80",
  "https://images.unsplash.com/photo-1535189043414-47a3c49a0bed?w=700&q=80",
  "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=700&q=80",
  "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=700&q=80",
];

const evergreenShades = [
  { name: "Deep Pine", hex: "#1B4332" },
  { name: "Evergreen", hex: "#2D6A4F" },
  { name: "Forest Mist", hex: "#40916C" },
  { name: "Soft Sage", hex: "#74C69D" },
];

export default function FactModal({
  selectedFact,
  onClose,
  playlist,
  currentSong,
  isPlaying,
  onPlaySong,
}) {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [selectedFact]);

  const handleNextPhoto = (listLength) => {
    setPhotoIndex((prev) => (prev + 1) % listLength);
  };

  return (
    <AnimatePresence>
      {selectedFact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-pink-950/40 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl border-2 overflow-hidden ${
              selectedFact === "colour"
                ? "bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#40916C] border-[#95D5B2]/60 text-white"
                : "bg-white/95 border-pink-200 text-pink-950"
            }`}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                selectedFact === "colour"
                  ? "bg-white/20 hover:bg-white/30 text-white"
                  : "bg-pink-100 hover:bg-pink-200 text-pink-800"
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* 1. FAVOURITE COLOUR: EVERGREEN */}
            {selectedFact === "colour" && (
              <div className="text-center space-y-5 pt-2">
                <div className="inline-flex items-center gap-1.5 bg-white/15 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D8F3DC]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Her Favourite Shade
                </div>

                <h3 className="font-script text-5xl text-[#D8F3DC]">
                  Evergreen ♡
                </h3>

                <p className="text-sm text-[#D8F3DC]/90 leading-relaxed px-2">
                  Calm, timeless, and effortlessly beautiful—just like you, Vhixent.
                  A colour that never fades, no matter the season. 🌿
                </p>

                {/* Evergreen Colour Palette Swatches */}
                <div className="grid grid-cols-4 gap-2.5 pt-2">
                  {evergreenShades.map((shade) => (
                    <div key={shade.hex} className="flex flex-col items-center gap-1.5">
                      <div
                        style={{ backgroundColor: shade.hex }}
                        className="w-12 h-12 rounded-2xl border-2 border-white/50 shadow-md"
                      />
                      <span className="text-[11px] font-medium text-[#D8F3DC]">
                        {shade.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. FAVOURITE FOOD: CHOP SUEY */}
            {selectedFact === "food" && (
              <div className="text-center space-y-4">
                <h3 className="font-script text-4xl text-pink-600">
                  Chop Suey Cravings ♡
                </h3>

                <motion.div
                  key={photoIndex}
                  initial={{ opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => handleNextPhoto(chopSueyPhotos.length)}
                  className="relative cursor-pointer group rounded-2xl overflow-hidden shadow-lg border-4 border-pink-100"
                >
                  <img
                    src={chopSueyPhotos[photoIndex]}
                    alt="Tasty Chop Suey"
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/55 backdrop-blur-xs text-white text-xs font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap">
                    Tap photo for next tasty pic ({photoIndex + 1}/{chopSueyPhotos.length}) ✨
                  </div>
                </motion.div>

                <p className="text-xs sm:text-sm text-pink-900/80 font-medium">
                  Warm, savoury, and comforting—hope you get a bowl of Chop Suey soon! 🥢
                </p>
              </div>
            )}

            {/* 3. DREAM PLACE: EDINBURGH */}
            {selectedFact === "place" && (
              <div className="text-center space-y-4">
                <h3 className="font-script text-4xl text-pink-600">
                  Dreaming of Edinburgh ♡
                </h3>

                <motion.div
                  key={photoIndex}
                  initial={{ opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => handleNextPhoto(edinburghPhotos.length)}
                  className="relative cursor-pointer group rounded-2xl overflow-hidden shadow-lg border-4 border-pink-100"
                >
                  <img
                    src={edinburghPhotos[photoIndex]}
                    alt="Edinburgh"
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/55 backdrop-blur-xs text-white text-xs font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap">
                    Tap photo to explore Edinburgh ({photoIndex + 1}/{edinburghPhotos.length}) 🏰
                  </div>
                </motion.div>

                <p className="text-xs sm:text-sm text-pink-900/80 font-medium">
                  Historic streets, dreamy castles, and cozy skies—one day you&apos;ll be right there! ✨
                </p>
              </div>
            )}

            {/* 4. FAVOURITE SONGS */}
            {selectedFact === "songs" && (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-1.5 text-pink-500">
                  <Music className="w-5 h-5" />
                  <h3 className="font-script text-4xl text-pink-600">
                    Her Playlist ♡
                  </h3>
                </div>
                <p className="text-xs text-pink-900/75 font-medium">
                  Tap any song below to play it right now ♫
                </p>

                <div className="space-y-3 pt-1">
                  {playlist.map((track, idx) => {
                    const isThisPlaying = currentSong === idx && isPlaying;
                    return (
                      <div
                        key={idx}
                        onClick={() => onPlaySong(idx)}
                        className={`flex items-center justify-between p-3 rounded-2xl border transition cursor-pointer ${
                          isThisPlaying
                            ? "bg-pink-100 border-pink-400 shadow-sm"
                            : "bg-pink-50/70 border-pink-200 hover:bg-pink-100/70"
                        }`}
                      >
                        <div className="flex items-center gap-3 text-left">
                          <img
                            src={track.cover}
                            alt={track.title}
                            className="w-12 h-12 rounded-xl object-cover shadow-xs"
                          />
                          <div>
                            <p className="text-sm font-bold text-pink-950">
                              {track.title}
                            </p>
                            <p className="text-xs text-pink-700/80 font-medium">
                              {track.artist}
                            </p>
                          </div>
                        </div>

                        <button className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md cursor-pointer">
                          {isThisPlaying ? (
                            <Pause className="w-4 h-4 fill-white" />
                          ) : (
                            <Play className="w-4 h-4 fill-white ml-0.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. BIRTHDAY */}
            {selectedFact === "birthday" && (
              <div className="text-center space-y-4 py-2">
                <div className="w-14 h-14 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center mx-auto">
                  <Cake className="w-7 h-7" />
                </div>
                <h3 className="font-script text-5xl text-pink-600">
                  August 27 ♡
                </h3>
                <p className="text-sm text-pink-900/85 leading-relaxed">
                  The day the world got a little brighter and a lot kinder.
                  Always wishing you endless happiness, Vhixent! 🎂✨
                </p>
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500 mx-auto animate-bounce" />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}