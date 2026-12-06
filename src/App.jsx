import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import vhixentPhoto from "./assets/photo.jpeg";
import johnWayneSong from "./assets/john-wayne.mp3";
import aphroditeSong from "./assets/aphrodite.mp3";
import AboutPage from "./components/AboutPage";
import GalleryPage from "./components/GalleryPage";
import FavouritesPage from "./components/FavouritesPage";
import SurprisePage from "./components/SurprisePage";
import FactModal from "./components/FactModal";
import {
  Home, User, Image as ImageIcon, Heart, Gift,
  Play, Pause, SkipForward, Crown, Menu, X, Paperclip, ArrowRight, Sparkles
} from "lucide-react";
import {
  CakeIcon,
  PaletteIcon,
  MusicNoteIcon,
  FoodBowlIcon,
  MapPinIcon,
  PinkBowIcon,
} from "./components/CuteIcons";
 


const navItems = [
  { id: "home", name: "Home", icon: Home },
  { id: "about", name: "About", icon: User },
  { id: "gallery", name: "Gallery", icon: ImageIcon },
  { id: "favourites", name: "Favourites", icon: Heart },
  { id: "surprise", name: "Surprise", icon: Gift },
];

const playlist = [
  {
    title: "John Wayne",
    artist: "Cigarettes After Sex",
    src: johnWayneSong,
    cover: "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=120&q=80",
  },
  {
    title: "Aphrodite",
    artist: "The Ridleys",
    src: aphroditeSong,
    cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120&q=80",
  },
];

const quickFacts = [
  { id: "birthday", icon: CakeIcon, label: "Birthday ♡", value: "Aug 27 ♡" },
  { id: "colour", icon: PaletteIcon, label: "Favourite Colour ♡", value: "Evergreen ♡" },
  { id: "songs", icon: MusicNoteIcon, label: "Favourite Songs", value: "John Wayne & Aphrodite" },
  { id: "food", icon: FoodBowlIcon, label: "Favourite Food ♡", value: "Chop Suey ♡" },
  { id: "place", icon: MapPinIcon, label: "Dream Place ♡", value: "Edinburgh ♡" },
];

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedFact, setSelectedFact] = useState(null);
  const [currentSong, setCurrentSong] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef(null);

  // Smart Autoplay on website load (with fallback on first tap/click if browser blocks it)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudio = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          window.removeEventListener("click", startAudio);
          window.removeEventListener("touchstart", startAudio);
        })
        .catch(() => {
          // Browser blocked autoplay until first user interaction
        });
    };

    startAudio();
    window.addEventListener("click", startAudio, { once: true });
    window.addEventListener("touchstart", startAudio, { once: true });

    return () => {
      window.removeEventListener("click", startAudio);
      window.removeEventListener("touchstart", startAudio);
    };
  }, []);

  // Play new song when switched while playing
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentSong, isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const playSpecificSong = (index) => {
    if (currentSong === index) {
      togglePlay();
    } else {
      setCurrentSong(index);
      setIsPlaying(true);
    }
  };

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length);
  };

  const handleNavClick = (id) => {
    if (
      id === "home" ||
      id === "about" ||
      id === "gallery" ||
      id === "favourites" ||
      id === "surprise"
    ) {
      setActivePage(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const song = playlist[currentSong];

  return (
    <div className="min-h-screen dreamy-bg relative selection:bg-pink-300 selection:text-white overflow-hidden">
      {/* Persistent Audio Player */}
      <audio ref={audioRef} src={song.src} onEnded={nextSong} />

      {/* Subtle Floating Sparkles */}
      <Sparkles className="hidden md:block w-5 h-5 text-pink-400/60 absolute top-28 left-12 animate-pulse" />
      <Sparkles className="hidden md:block w-4 h-4 text-amber-400/70 absolute top-44 right-20 animate-pulse" />

      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-white/60 backdrop-blur-md border-b border-pink-200/70 px-4 sm:px-8 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-1.5 text-pink-600 cursor-pointer"
          >
            <Crown className="w-4 h-4 -mt-3 -rotate-12 text-pink-500" />
            <span className="font-script text-2xl sm:text-3xl font-bold tracking-wide">
              Vhixent&apos;s World ♡
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? "bg-pink-300/60 text-pink-950 shadow-sm"
                      : "text-pink-900/75 hover:bg-pink-200/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Heart & Mobile Menu */}
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-pink-600 hidden md:block cursor-pointer hover:fill-pink-500 transition" />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-pink-800 p-1"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden mt-3 pb-2 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm text-left ${
                  activePage === item.id
                    ? "bg-pink-300/70 text-pink-950"
                    : "bg-white/80 text-pink-900"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Page Switcher */}
      {activePage === "about" ? (
        <AboutPage
          photo={vhixentPhoto}
          onBackHome={() => handleNavClick("home")}
          onGoToGallery={() => handleNavClick("gallery")}
          quickFacts={quickFacts}
          onSelectFact={setSelectedFact}
        />
      ) : activePage === "gallery" ? (
        <GalleryPage
          photo={vhixentPhoto}
          onBackAbout={() => handleNavClick("about")}
          onNext={() => handleNavClick("favourites")}
        />
      ) : activePage === "favourites" ? (
        <FavouritesPage onNext={() => handleNavClick("surprise")} />
      ) : activePage === "surprise" ? (
        <SurprisePage onBackHome={() => handleNavClick("home")} />
      ) : (
        <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-16 relative">
          {/* Floating Mini Music Player */}
          <div className="flex justify-start md:justify-end mb-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/75 backdrop-blur-md border border-white/90 shadow-md shadow-pink-200/60 rounded-2xl px-3.5 py-2 flex items-center gap-3 w-fit"
            >
              <img
                src={song.cover}
                alt={song.title}
                className="w-10 h-10 rounded-xl object-cover shadow-sm"
              />
              <div className="pr-1">
                <p className="text-xs sm:text-sm font-bold text-pink-950 leading-tight">
                  {song.title} ♫
                </p>
                <p className="text-[11px] text-pink-700/80 font-medium">
                  {song.artist}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 flex items-center justify-center transition shadow-inner cursor-pointer"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-pink-700" />
                  ) : (
                    <Play className="w-4 h-4 fill-pink-700 ml-0.5" />
                  )}
                </button>
                <button
                  onClick={nextSong}
                  className="w-8 h-8 rounded-full bg-pink-50 hover:bg-pink-200/70 text-pink-700 flex items-center justify-center transition cursor-pointer"
                  title="Switch Song"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Hero Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center my-4 sm:my-8">
            {/* Left Side: Polaroid Collage + Sticky Note */}
            <div className="relative flex justify-center items-center py-8">
              <motion.div
                whileHover={{ rotate: -14, scale: 1.04 }}
                className="hidden sm:block absolute left-2 lg:left-6 top-6 w-44 bg-white p-2.5 pb-8 shadow-lg rounded-sm -rotate-12 border border-pink-100"
              >
                <img
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80"
                  alt="Pastel Roses"
                  className="w-full h-44 object-cover"
                />
              </motion.div>

              <motion.div
                whileHover={{ rotate: 14, scale: 1.04 }}
                className="hidden sm:block absolute right-2 lg:right-6 top-8 w-44 bg-white p-2.5 pb-8 shadow-lg rounded-sm rotate-12 border border-pink-100"
              >
                <img
                  src="https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=400&q=80"
                  alt="Edinburgh"
                  className="w-full h-44 object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-60 sm:w-64 bg-white p-3 pb-10 shadow-xl shadow-pink-300/60 rounded-sm -rotate-2 border border-pink-100"
              >
                <PinkBowIcon className="w-16 h-16 absolute -top-7 left-1/2 -translate-x-1/2 drop-shadow-md z-20" />
                <img
                  src={vhixentPhoto}
                  alt="Vhixent"
                  className="w-full h-60 object-cover object-top"
                />
                <p className="font-script text-2xl text-center text-pink-950 mt-3">
                  Vhixent ♡
                </p>
              </motion.div>

              <motion.div
                whileHover={{ rotate: -2, scale: 1.05 }}
                className="absolute -bottom-4 left-2 sm:left-4 z-20 bg-pink-200/95 border border-pink-300/70 p-4 w-48 shadow-lg -rotate-6 rounded-sm"
              >
                <Paperclip className="w-5 h-5 text-pink-700 absolute -top-2.5 left-3 -rotate-45" />
                <p className="font-script text-lg leading-snug text-pink-950 text-center">
                  Distance means nothing when someone means everything ♡
                </p>
              </motion.div>
            </div>

            {/* Right Side: Script Heading & CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center flex flex-col items-center space-y-5 mt-6 md:mt-0"
            >
              <Crown className="w-8 h-8 text-pink-500 rotate-6" />

             <h1
  className="font-script text-5xl sm:text-6xl lg:text-7xl leading-tight drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
  style={{ color: "#4a1533" }}
>
  Welcome to <br />
  <span style={{ color: "#db2777" }}>Vhixent&apos;s little</span> <br />
  world ♡
</h1>

              <p className="text-pink-900/80 text-base sm:text-lg max-w-md font-medium">
                A little place filled with everything that makes you, YOU. ♡
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleNavClick("about")}
                className="mt-2 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-pink-400/40 flex items-center gap-2 cursor-pointer"
              >
                Explore Her World
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>

          {/* Interactive 5-Card Quick Favourites Strip */}
          <section id="favourites" className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <motion.button
                  key={fact.id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedFact(fact.id)}
                  className="group bg-white/75 hover:bg-white/90 backdrop-blur-md border border-white/90 hover:border-pink-300 rounded-2xl p-4 text-center shadow-sm shadow-pink-200/60 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <div className="mb-1 group-hover:scale-110 transition">
                    <Icon className="w-10 h-10" />
                  </div>
                  <p className="text-xs font-semibold text-pink-900/70">{fact.label}</p>
                  <p className="text-sm font-bold text-pink-950 leading-snug">{fact.value}</p>
                  <span className="text-[10px] font-semibold text-pink-500/80 mt-0.5">
                    Tap to open ♡
                  </span>
                </motion.button>
              );
            })}
          </section>
        </main>
      )}

      {/* Interactive Popup Modal */}
      <FactModal
        selectedFact={selectedFact}
        onClose={() => setSelectedFact(null)}
        playlist={playlist}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlaySong={playSpecificSong}
      />

      {/* Common Footer */}
      <footer className="pb-10 text-center flex items-center justify-center gap-3 text-pink-800/80 text-sm font-medium">
        <span className="h-[1px] w-12 bg-pink-400/50"></span>
        <span className="flex items-center gap-1 font-script text-xl">
          Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />, just for Vhixent
        </span>
        <span className="h-[1px] w-12 bg-pink-400/50"></span>
      </footer>
    </div>
  );
}