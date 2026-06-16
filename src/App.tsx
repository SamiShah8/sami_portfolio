import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Heart, 
  Star, 
  Compass, 
  Layers, 
  PenTool, 
  Coffee,
  Sun,
  Moon
} from 'lucide-react';

import { portfolioProjects, curationItems, editorialQuotes, botanicalFlowers } from './data';
import GlowingFlowerScroll from './components/GlowingFlowerScroll';
import CursorFollower from './components/CursorFollower';
import ContactForm from './components/ContactForm';
import FallingLeaves from './components/FallingLeaves';
import profilePic from './assets/profile.png';
import flower1 from './assets/flower1.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('ALL');
  const [selectedCuration, setSelectedCuration] = useState('florals');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bloomLevels, setBloomLevels] = useState<Record<string, number>>({});

  const [isLightMode, setIsLightMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sami-theme') === 'light';
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLightMode) {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('sami-theme', isLightMode ? 'light' : 'dark');
  }, [isLightMode]);

  const [processedBloomLevel, setProcessedBloomLevel] = useState(0);
  const [activeHeroFlower, setActiveHeroFlower] = useState(0);

  const heroFlowers = [
    {
      name: "Digitalis purpurea",
      commonName: "Wild Lilac Foxglove",
      colorName: "Amethyst Veil",
      hex: "#a78bfa",
      imageUrl: flower1,
      number: "No. 7",
      quote: "Divine protection, elegant height, and focused creativity."
    },
    {
      name: "Helianthus annuus",
      commonName: "Sunset Sunflower",
      colorName: "Amber Aurora",
      hex: "#f97316",
      imageUrl: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=1000&auto=format&fit=crop&q=80",
      number: "No. 3",
      quote: "Sacred devotion, radiant summer warmth, and absolute clarity."
    },
    {
      name: "Delphinium elatum",
      commonName: "Azure Larkspur",
      colorName: "Glacial Cyan",
      hex: "#06b6d4",
      imageUrl: "https://images.unsplash.com/photo-1546842931-886c185b4c8c?w=1000&auto=format&fit=crop&q=80",
      number: "No. 5",
      quote: "Infinity, celestial tranquility, and deep refreshing emotion."
    }
  ];

  // Monitor scroll distance to add elegant frosted border to top nav header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter projects by tab
  const filteredProjects = portfolioProjects.filter((project) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'EDITORIALS') return project.category.includes('EDITORIAL');
    if (activeTab === 'STUDIO') return project.category.includes('STUDIO') || project.category.includes('INTERIOR');
    return true;
  });

  return (
    <div className="relative min-h-screen bg-bg-dark text-text-white antialiased overflow-x-hidden selection:bg-primary-gold selection:text-bg-dark transition-colors duration-500">
      {/* Texture grain overlay representing premium soft luxury textured paper */}
      <div className="absolute inset-0 grain-overlay pointer-events-none z-0 opacity-40 animate-pulse-slow" />

      {/* Modern Cursor Follower - Star / Love tracker */}
      <CursorFollower />

      {/* Beautiful drifting and falling leaves that react to user scrolling smoothly */}
      <FallingLeaves />

      {/* Flower scroll & blooming fixed indicator */}
      <GlowingFlowerScroll />

      {/* Floating Ambient Aura Glows (Background visuals) */}
      <div className="absolute top-[10%] left-[60%] w-[350px] h-[350px] bg-primary-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[450px] h-[450px] bg-rose-gold/4 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute top-[75%] left-[50%] w-[400px] h-[400px] bg-primary-gold/3 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Elegant Header */}
      <header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled 
            ? 'bg-bg-dark/85 border-b border-primary-gold/10 backdrop-blur-md py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="flex flex-col group justify-start">
            <span className="font-serif text-xl md:text-2xl tracking-normal text-text-white leading-tight group-hover:text-primary-gold transition-colors">
              Samiksha
            </span>
            <span className="font-serif text-xl md:text-2xl tracking-normal text-primary-gold md:mt-[-4px] leading-tight group-hover:text-text-white transition-colors">
              Shah
            </span>
          </a>

          {/* Desktop Links & Theme Switcher */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {['About', 'Portfolio', 'Journal', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-mono text-[10px] tracking-[0.25em] uppercase text-rose-gold/70 hover:text-text-white transition-colors relative py-1 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Split separator */}
            <div className="h-4 w-[1px] bg-primary-gold/20" />

            {/* Interactive Theme Switcher Toggle */}
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="relative w-8 h-8 rounded-full border border-primary-gold/20 hover:border-primary-gold/50 flex items-center justify-center text-primary-gold hover:text-text-white transition-all duration-300 focus:outline-none cursor-pointer group/themebtn"
              title={isLightMode ? "Switch to Nocturnal garden (dark mode)" : "Switch to Diurnal sunburst (light mode)"}
            >
              <div className="absolute inset-0 rounded-full bg-primary-gold/5 scale-0 group-hover/themebtn:scale-100 transition-transform duration-300" />
              {isLightMode ? <Moon size={13} /> : <Sun size={13} />}
            </button>
          </div>

          {/* Mobile Theme Toggle & Drawer Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="w-8 h-8 rounded-full border border-primary-gold/15 flex items-center justify-center text-primary-gold hover:text-text-white focus:outline-none transition-colors cursor-pointer"
              title={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
            >
              {isLightMode ? <Moon size={13} /> : <Sun size={13} />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-primary-gold hover:text-text-white focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-4/5 max-w-xs bg-bg-card border-l border-primary-gold/15 z-50 flex flex-col justify-between p-8 shadow-2xl"
          >
            <div className="space-y-8">
              <div className="flex justify-between items-center pb-4 border-b border-primary-gold/10">
                <span className="font-serif italic text-lg text-primary-gold">Editorial Aura</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-rose-gold hover:text-text-white"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex flex-col gap-6 pt-4">
                {['About', 'Portfolio', 'Journal', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-2xl text-text-white/90 hover:text-primary-gold transition-all flex items-center justify-between group"
                  >
                    <span>{item}</span>
                    <ArrowUpRight size={16} className="text-primary-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-[9px] tracking-widest text-rose-gold/50 uppercase">
                HELD IN STILLNESS • EST. 2026
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-rose-gold hover:text-text-white">
                  <Instagram size={18} />
                </a>
                <a href="#" className="text-rose-gold hover:text-text-white">
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Main Content Grid */}
      <main className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 pt-32 pb-24 space-y-32 md:space-y-48">
        
        {/* HERO SECTION */}
        <section id="hero" className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center min-h-[75vh]">
          {/* Main Hero Left Description */}
          <div className="md:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.35em] text-primary-gold uppercase block">
                {editorialQuotes.heroTagline}
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-text-white leading-tight tracking-tight">
                {editorialQuotes.heroMainTitle}
                <span className="italic block text-primary-gold mt-2 font-serif font-normal">
                  {editorialQuotes.heroItalicTitle}
                </span>
              </h1>
            </div>

            <div className="h-[1px] w-24 bg-rose-gold/30" />

            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#about"
                className="px-6 py-3 rounded-full bg-primary-gold/10 border border-primary-gold/30 hover:border-primary-gold text-xs font-mono tracking-[0.15em] uppercase text-rose-gold hover:text-text-white transition-all flex items-center gap-2 group cursor-pointer shadow-lg"
              >
                <span>EXPLORE STORY</span>
                <span className="w-1.5 h-1.5 bg-primary-gold rounded-full group-hover:scale-130 transition-transform animate-pulse" />
              </a>
              <a
                href="#portfolio"
                className="px-6 py-3 text-xs font-mono tracking-[0.15em] uppercase text-text-white hover:text-primary-gold transition-all flex items-center gap-2 cursor-pointer btn-secondary"
              >
                <span>PORTFOLIO</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Main Hero Right: Gorgeous Arched Bouquet Box with Interactive Selector */}
          <div className="md:col-span-6 relative flex flex-col items-center justify-center space-y-6">
            {/* Dynamic glowing radial aura behind the active flower design */}
            <div 
              className="absolute w-[350px] h-[350px] rounded-full filter blur-[120px] opacity-15 pointer-events-none transition-all duration-[1200ms] ease-out z-0"
              style={{ backgroundColor: heroFlowers[activeHeroFlower].hex }}
            />

            {/* Elegant framing geometries behind the flower arch */}
            <div className="absolute inset-0 border border-primary-gold/15 rounded-t-[180px] rounded-b-[30px] transform translate-x-4 translate-y-4 pointer-events-none z-0" />
            
            {/* Outer flower container with beautiful overlay */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-[40px] border border-primary-gold/20 group shadow-2xl z-10 bg-bg-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHeroFlower}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.65, ease: "easeInOut" }}
                  className="w-full h-full relative"
                >
                  <img
                    src={heroFlowers[activeHeroFlower].imageUrl}
                    alt={heroFlowers[activeHeroFlower].commonName}
                    className="w-full h-full object-cover transform scale-102 group-hover:scale-[1.06] transition-transform duration-[3000ms] ease-out select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/75 via-transparent to-transparent opacity-85" />

                  {/* Dynamic Color overlay glow ring */}
                  <div 
                    className="absolute inset-0 border border-t-[8px] border-b-[8px] transition-all duration-[1000ms]"
                    style={{ borderColor: `${heroFlowers[activeHeroFlower].hex}25` }}
                  />
                  
                  {/* Float Card Indicator inside Image Frame */}
                  <div className="absolute bottom-6 right-6 bg-bg-dark/90 backdrop-blur-md border border-primary-gold/25 px-4 py-2.5 rounded-lg text-right max-w-[200px] shadow-xl">
                    <p className="font-serif italic text-xs text-text-white">{heroFlowers[activeHeroFlower].name}</p>
                    <p 
                      className="font-mono text-[8px] tracking-[0.2em] font-bold mt-1 uppercase transition-colors duration-500"
                      style={{ color: heroFlowers[activeHeroFlower].hex }}
                    >
                      {heroFlowers[activeHeroFlower].colorName} • {heroFlowers[activeHeroFlower].number}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Design Buds Selector */}
            <div className="flex flex-col items-center space-y-3 z-20 relative w-full max-w-[400px]">
              <div className="flex items-center gap-4 bg-bg-dark/90 border border-primary-gold/20 px-5 py-2.5 rounded-full backdrop-blur-md shadow-lg">
                <span className="font-mono text-[8px] tracking-[0.2em] text-rose-gold/60 uppercase">
                  SELECT SPECTACLE:
                </span>
                <div className="flex items-center gap-3">
                  {heroFlowers.map((fl, idx) => {
                    const isActive = activeHeroFlower === idx;
                    return (
                      <button
                        key={fl.name}
                        onClick={() => setActiveHeroFlower(idx)}
                        className="relative w-6 h-6 flex items-center justify-center focus:outline-none interactive-bloom p-0 m-0 cursor-pointer group/bud"
                        title={fl.commonName}
                      >
                        {/* Selected halo ring */}
                        <span 
                          className="absolute inset-0 rounded-full border border-dashed transition-all duration-500 scale-140 opacity-0 group-hover/bud:opacity-40"
                          style={{ borderColor: fl.hex, transform: isActive ? 'scale(1.4) rotate(45deg)' : 'scale(1) rotate(0)' }}
                        />
                        {/* Core Bud Point */}
                        <span 
                          className="w-3.5 h-3.5 rounded-full transition-all duration-300"
                          style={{ 
                            backgroundColor: fl.hex,
                            transform: isActive ? 'scale(1.15)' : 'scale(0.85)',
                            boxShadow: isActive ? `0 0 12px ${fl.hex}` : 'none'
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Poetic description of active flower */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHeroFlower}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="text-center px-4"
                >
                  <p className="font-serif italic text-[11px] text-rose-gold/75 max-w-sm leading-relaxed">
                    "{heroFlowers[activeHeroFlower].quote}"
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Micro decorative line-art badge */}
            <div className="absolute top-[8%] left-[-8%] hidden lg:block p-4 border border-primary-gold/15 bg-bg-card/95 rounded-xl space-y-1 backdrop-blur-sm z-20 shadow-md">
              <span className="text-[8px] tracking-widest text-rose-gold font-mono block uppercase">Slow Living Craft</span>
              <p className="font-serif italic text-[10px] text-text-white/80">"Notice the silent breath."</p>
            </div>
          </div>
        </section>

        {/* SEC_BIOGRAPHY: A Journey of Essence */}
        <section id="about" className="space-y-16 scroll-mt-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Portrait of Samiksha */}
            <div className="md:col-span-5 relative">
              {/* Outer decorative gold border framing */}
              <div className="absolute -inset-4 border border-primary-gold/10 rounded-[32px] pointer-events-none" />
              
              {/* Top-left soft pink watercolor splash graphic effect */}
              <div className="absolute -top-12 -left-12 w-32 h-32 opacity-25 pointer-events-none select-none">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 0 C40 25, 10 30, 20 50 C30 70, 70 80, 80 50 C90 20, 60 25, 50 0 Z" fill="currentColor" className="text-primary-gold" filter="blur(16px)" />
                </svg>
              </div>

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-[24px] border border-primary-gold/20 aspect-[3/4] shadow-2xl group">
                <img
                  src={profilePic}
                  alt="Creative Portrait Samiksha Shah in soft linen"
                  className="w-full h-full object-cover grayscale brightness-95 opacity-90 group-hover:scale-102 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 select-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded dynamic rose-petal stamp in corner to break rigid box */}
                <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full border border-primary-gold/25 bg-bg-dark/95 flex items-center justify-center text-primary-gold pointer-events-none">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-6 h-6 animate-spin-slow">
                    <path d="M50 0 C55 35, 75 35, 75 50 C75 75, 56 75, 50 95 C44 75, 25 75, 25 50 C25 25, 44 25, 50 5 Z" />
                  </svg>
                </div>
              </div>

              {/* Captive text label */}
              <p className="font-serif italic text-xs text-primary-gold mt-4 text-left pl-2">
                A curator of moments and curator of form.
              </p>
            </div>

            {/* Right Column: Narrative Biographies & High-End Pullquote */}
            <div className="md:col-span-7 space-y-8">
              <span className="font-mono text-[10px] tracking-[0.3em] text-rose-gold uppercase block">
                A Journey of Essence
              </span>

              {/* Massive Editorial Pull Quote */}
              <blockquote className="font-serif text-3xl sm:text-4xl text-text-white leading-tight tracking-wide font-light italic border-l-2 border-primary-gold pl-6 py-2">
                {editorialQuotes.pullQuote}
              </blockquote>

              {/* Body Text */}
              <div className="space-y-6 text-text-white/80 font-sans text-sm sm:text-base leading-relaxed tracking-wide">
                <p>{editorialQuotes.biography}</p>
                <p className="text-rose-gold/90">{editorialQuotes.secondaryBio}</p>
              </div>

              {/* Fine horizontal dividing line */}
              <div className="h-[0.5px] w-full bg-primary-gold/20 pt-2" />

              {/* Highlight credentials or metadata metrics */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div>
                  <p className="font-serif italic text-xl text-primary-gold">08+</p>
                  <p className="font-mono text-[9px] tracking-widest text-rose-gold/65 uppercase mt-1">Solar Years</p>
                </div>
                <div>
                  <p className="font-serif italic text-xl text-primary-gold">40+</p>
                  <p className="font-mono text-[9px] tracking-widest text-rose-gold/65 uppercase mt-1">Grown Brands</p>
                </div>
                <div>
                  <p className="font-serif italic text-xl text-primary-gold">100%</p>
                  <p className="font-mono text-[9px] tracking-widest text-rose-gold/65 uppercase mt-1">Silent Effort</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SEC_DIURNAL: Dialectics of Light & Shadow */}
        <section id="diurnal" className="space-y-12 scroll-mt-24">
          <div className="border-b border-primary-gold/15 pb-6">
            <span className="font-mono text-[10px] tracking-[0.3em] text-primary-gold uppercase block">
              THE NATURE OF SPECTRUMS
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-text-white mt-2">
              The Diurnal & Nocturnal Dialectic
            </h2>
            <p className="font-sans text-xs text-rose-gold/70 max-w-xl mt-3">
              Explore how shifting illumination changes our relationship with space, botany, and curated imagery. Toggling below will cascade the lighting spectrum across Samiksha's entire digital catalog in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dark Mode Card Choice */}
            <div 
              onClick={() => setIsLightMode(false)}
              className={`p-8 rounded-2xl border transition-all duration-500 cursor-pointer text-left relative overflow-hidden group ${
                !isLightMode 
                  ? 'bg-rose-gold/5 border-primary-gold shadow-2xl scale-[1.01]' 
                  : 'bg-bg-card border-primary-gold/10 hover:border-primary-gold/35 opacity-75 hover:opacity-95'
              }`}
            >
              {/* Backglow overlay */}
              <div className="absolute -right-16 -bottom-16 w-36 h-36 rounded-full bg-violet-500/10 filter blur-3xl group-hover:scale-125 transition-transform duration-700" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] tracking-widest text-[#a78bfa] font-bold uppercase py-1 px-2.5 rounded bg-[#121414]/80 border border-stone-850">
                    NOCTURNAL SPECTRUM
                  </span>
                  <span className="font-serif text-xs italic text-stone-400">Nightfall</span>
                </div>
                
                <h3 className="font-serif text-2xl font-light text-text-white">The Shaded Sanctuary</h3>
                <p className="font-sans text-xs text-rose-gold/70 leading-relaxed">
                  A sanctuary of moody obsidian, rich stone grays, and soft neon floral light flares. Excellent for late hours, focused contemplation, and mysterious editorial depths.
                </p>

                <div className="flex items-center gap-2 pt-2 text-[#a78bfa] font-mono text-[10px] tracking-wider uppercase font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] animate-pulse" />
                  {!isLightMode ? "CURRENTLY ACTIVE (DARK MODE)" : "ACTIVATE NOCTURNAL GARDEN"}
                </div>
              </div>
            </div>

            {/* Light Mode Card Choice */}
            <div 
              onClick={() => setIsLightMode(true)}
              className={`p-8 rounded-2xl border transition-all duration-500 cursor-pointer text-left relative overflow-hidden group ${
                isLightMode 
                  ? 'bg-primary-gold/10 border-primary-gold shadow-2xl scale-[1.01]' 
                  : 'bg-bg-card border-primary-gold/10 hover:border-primary-gold/35 opacity-75 hover:opacity-95'
              }`}
            >
              {/* Backglow overlay */}
              <div className="absolute -right-16 -bottom-16 w-36 h-36 rounded-full bg-amber-500/10 filter blur-3xl group-hover:scale-125 transition-transform duration-700" />

              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] tracking-widest text-amber-600 font-bold uppercase py-1 px-2.5 rounded bg-amber-50 border border-amber-200/50">
                    DIURNAL SPECTRUM
                  </span>
                  <span className="font-serif text-xs italic text-amber-700">Dayspring</span>
                </div>

                <h3 className="font-serif text-2xl font-light text-text-white">The Sunlit Conservatory</h3>
                <p className="font-sans text-xs text-rose-gold/70 leading-relaxed">
                  A bright canvas of linen, pristine sand, slate-charcoal letterforms, and warm earth tones. Designed to reflect daylight, breathe fresh air, and celebrate spacious clarity.
                </p>

                <div className="flex items-center gap-2 pt-2 text-amber-600 font-mono text-[10px] tracking-wider uppercase font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  {isLightMode ? "CURRENTLY ACTIVE (LIGHT MODE)" : "ACTIVATE DIURNAL SUNBURST"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEC_PORTFOLIO: The Collected Works */}
        <section id="portfolio" className="space-y-16 scroll-mt-24">
          
          {/* Header Row: Title and Filters */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-primary-gold/10 pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] tracking-[0.3em] text-primary-gold uppercase block">
                EDITORIAL GALLERY
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-text-white">
                The Collected Works
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {['ALL', 'EDITORIALS', 'STUDIO'].map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-[10px] tracking-[0.2em] font-mono uppercase transition-all duration-300 relative overflow-hidden ${
                      active
                        ? 'bg-primary-gold/10 text-rose-gold border border-primary-gold'
                        : 'text-rose-gold/65 hover:text-text-white'
                    }`}
                  >
                    <span>{tab} PROJECTS</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetrical Scrapbook Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`${project.spanClass} group relative flex flex-col justify-between overflow-hidden rounded-xl border border-primary-gold/15 bg-bg-card cursor-pointer`}
                >
                  {/* Subtle card hover glow border */}
                  <div className="absolute inset-0 border border-primary-gold/0 group-hover:border-primary-gold/30 transition-colors duration-700 rounded-xl pointer-events-none z-20" />

                  {/* Image wrapper with high-contrast scaling */}
                  <div className="relative w-full h-[82%] md:h-[86%] overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-[1500ms] select-none"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient overlay that shifts on hover */}
                    <div className="absolute inset-0 bg-bg-dark/20 group-hover:bg-bg-dark/40 transition-colors duration-500" />

                    {/* Left floating category indicator */}
                    <div className="absolute top-4 left-4 bg-bg-dark/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-primary-gold/10">
                      <span className="font-mono text-[9px] tracking-widest text-rose-gold font-semibold">
                        {project.tag}
                      </span>
                    </div>

                    {/* Favorite/Love icon container that glows on hover */}
                    <div className="absolute top-4 right-4 text-rose-gold/55 group-hover:text-primary-gold transition-colors filter duration-500">
                      {idx % 2 === 0 ? <Star size={16} fill="currentColor" className="opacity-0 group-hover:opacity-100 transition-opacity" /> : <Heart size={16} fill="currentColor" className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </div>
                  </div>

                  {/* Card Footer Details */}
                  <div className="p-4 md:p-6 bg-bg-card flex items-center justify-between z-10 border-t border-primary-gold/10 h-[18%] md:h-[14%]">
                    <div className="space-y-1">
                      <p className="font-mono text-[8px] tracking-[0.25em] text-rose-gold uppercase">
                        {project.category}
                      </p>
                      <h3 className="font-serif text-lg md:text-xl text-text-white font-light group-hover:text-primary-gold transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-primary-gold/20 flex items-center justify-center text-rose-gold/75 group-hover:bg-primary-gold group-hover:text-bg-dark transition-all duration-300">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* SEC_CURATIONS: Curations: What I Love */}
        <section id="journal" className="space-y-16 scroll-mt-24">
          <div className="space-y-4 text-center">
            <span className="font-mono text-xs tracking-[0.35em] text-primary-gold uppercase block">
              MINDFUL ARTIFACTS
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-text-white">
              What I Love
            </h2>
            <div className="w-12 h-[1.5px] bg-primary-gold mx-auto opacity-50" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            
            {/* Left Column: Interactive curation tab buttons with icons */}
            <div className="lg:col-span-5 space-y-4">
              {curationItems.map((item) => {
                const isSelected = selectedCuration === item.id;
                
                // Select correct Lucide icon based on iconType configuration
                const iconMap = {
                  flower: <Compass className="w-4 h-4" />,
                  frame: <Layers className="w-4 h-4" />,
                  feather: <PenTool className="w-4 h-4" />,
                  cup: <Coffee className="w-4 h-4" />
                };

                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedCuration(item.id)}
                    className={`curation-card w-full p-6 text-left rounded-xl transition-all duration-500 border flex gap-4 ${
                      isSelected
                        ? 'bg-bg-card border-primary-gold shadow-[0_4px_30px_rgba(201,137,122,0.06)] scale-102'
                        : 'bg-transparent border-primary-gold/10 hover:border-primary-gold/30'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg border transition-colors ${
                      isSelected 
                        ? 'bg-primary-gold/15 border-primary-gold text-rose-gold' 
                        : 'bg-bg-dark border-primary-gold/10 text-rose-gold/55'
                    }`}>
                      {iconMap[item.iconType]}
                    </div>

                    <div className="space-y-1">
                      <h4 className={`font-serif text-lg tracking-wider ${
                        isSelected ? 'text-rose-gold' : 'text-text-white/85'
                      }`}>
                        {item.title}
                      </h4>
                      <p className="font-mono text-[10px] tracking-normal text-rose-gold/70">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Display detailed essay block of active curation selection */}
            <div className="lg:col-span-7 bg-bg-card border border-primary-gold/15 p-8 md:p-12 rounded-2xl relative overflow-hidden shadow-2xl min-h-[380px] flex items-center">
              {/* Soft decorative visual detail behind text */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none text-primary-gold">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M100 0 C80 20, 80 40, 100 60 C80 40, 60 40, 40 20 Z" />
                </svg>
              </div>

              <AnimatePresence mode="wait">
                {curationItems.map((item) => {
                  if (item.id !== selectedCuration) return null;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-6 w-full"
                    >
                      <span className="font-mono text-[9px] tracking-[0.35em] text-primary-gold uppercase block">
                        CURATION ETHOS
                      </span>
                      <h3 className="font-serif italic text-3xl text-rose-gold">
                        Regarding {item.title.toLowerCase()}
                      </h3>
                      <div className="h-[0.5px] w-16 bg-primary-gold" />
                      <p className="font-serif italic text-base md:text-lg text-text-white/95 leading-relaxed leading-8">
                        "{item.detailedText}"
                      </p>
                      
                      <div className="flex items-center gap-3 pt-2">
                        <span className="w-1.5 h-1.5 bg-primary-gold rounded-full animate-ping" />
                        <span className="font-mono text-[9px] tracking-widest text-rose-gold/60 uppercase">
                          CRAFTED WITH INTENTIONAL SLOW MOMENTUM
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* SEC_CONTACT: Contact Form */}
        <section id="contact" className="space-y-16 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Get In Touch header callout and physical properties */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-xs tracking-[0.35em] text-primary-gold uppercase block">
                  GET IN TOUCH
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-light text-text-white leading-tight pb-4">
                  Let's create something <span className="italic text-primary-gold font-normal block font-serif">beautiful together.</span>
                </h2>
              </div>

              {/* Majestic Massive clickable mail link */}
              <div className="space-y-2">
                <a
                  href="mailto:hello@samishah.co"
                  className="font-serif text-3xl sm:text-4xl text-text-white hover:text-rose-gold transition-colors inline-block tracking-wide relative group"
                >
                  hello@samishah.com
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </div>

              <div className="space-y-2 font-sans text-sm text-text-white/75 max-w-[350px] leading-relaxed">
                <p>Now taking bespoke projects, curated books, and visual direction requests for winter 2026/2027.</p>
              </div>

              {/* Decorative SVG Line art / divider link highlights */}
              <div className="flex gap-4 pt-4">
                <a 
                  href="https://instagram.com" 
                  aria-label="Instagram Profile" 
                  target="_blank" 
                  className="w-10 h-10 rounded-full border border-primary-gold/25 flex items-center justify-center text-rose-gold hover:border-primary-gold hover:text-primary-gold transition-all"
                >
                  <Instagram size={16} />
                </a>
                <a 
                  href="https://twitter.com" 
                  aria-label="Twitter Profile"
                  target="_blank" 
                  className="w-10 h-10 rounded-full border border-primary-gold/25 flex items-center justify-center text-rose-gold hover:border-primary-gold hover:text-primary-gold transition-all"
                >
                  <Twitter size={16} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  aria-label="LinkedIn Profile"
                  target="_blank" 
                  className="w-10 h-10 rounded-full border border-primary-gold/25 flex items-center justify-center text-rose-gold hover:border-primary-gold hover:text-primary-gold transition-all"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>

            {/* Right Column: Contact form box container with natural borders */}
            <div className="lg:col-span-7 bg-bg-card border border-primary-gold/15 p-8 md:p-12 rounded-xl relative shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1.5px] w-24 bg-primary-gold" />
              <ContactForm />
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-primary-gold/10 py-12 bg-bg-dark relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          
          {/* Logo stamp stacked */}
          <div className="space-y-1">
            <span className="font-serif text-lg tracking-wider text-text-white block">Samiksha Shah</span>
            <span className="font-mono text-[9px] tracking-widest text-rose-gold/60 uppercase block">Curator & Storyteller</span>
          </div>

          {/* Privacy & Legal links */}
          <div className="flex gap-8 text-[11px] font-mono text-rose-gold/75">
            <a href="#" className="hover:text-text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-text-white transition-colors">Press Kit</a>
          </div>

          {/* Copyright mark */}
          <p className="font-mono text-[10px] tracking-wider text-rose-gold/55">
            © 2026 SAMIKSHA SHAH. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}
