import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wind, RefreshCw, Layers } from 'lucide-react';

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  angle: number;
  spin: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  shape: 'rose' | 'lavender' | 'cherry' | 'mimosa' | 'marigold' | 'hydrangea' | 'leaf';
  swayFrequency: number;
  swayAmplitude: number;
  swayPhase: number;
  depth: number; // For parallax effect
}

const PALETTE = [
  { name: 'Rose Red', color: '#ef4444', shape: 'rose' as const },
  { name: 'Lavender Purple', color: '#8b5cf6', shape: 'lavender' as const },
  { name: 'Sakura Pink', color: '#ec4899', shape: 'cherry' as const },
  { name: 'Mimosa Amber', color: '#eab308', shape: 'mimosa' as const },
  { name: 'Marigold Orange', color: '#f97316', shape: 'marigold' as const },
  { name: 'Hydrangea Blue', color: '#06b6d4', shape: 'hydrangea' as const },
  { name: 'Eucalyptus Green', color: '#84cc16', shape: 'leaf' as const },
];

export default function FallingLeaves() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeSpecies, setActiveSpecies] = useState<'all' | 'rose' | 'lavender' | 'cherry' | 'marigold' | 'hydrangea'>('all');
  const [intensity, setIntensity] = useState<number>(45); // Max concurrent petals
  const [gustStrength, setGustStrength] = useState<number>(0);
  const [leafCount, setLeafCount] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core references
  const petalsRef = useRef<Petal[]>([]);
  const scrollYRef = useRef(0);
  const scrollDeltaRef = useRef(0);
  const requestRef = useRef<number | null>(null);
  const widthRef = useRef(1200);
  const heightRef = useRef(800);

  // Monitor scroll behavior smoothly
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY;
      
      // Accumulate scroll acceleration force
      scrollDeltaRef.current = Math.min(Math.max(diff * 0.18, -35), 35);
      scrollYRef.current = currentScrollY;
      lastScrollY = currentScrollY;

      // Spawn some extra petals directly from the top or sides during fast scroll
      if (Math.abs(scrollDeltaRef.current) > 2) {
        const extraCount = Math.floor(Math.abs(scrollDeltaRef.current) * 0.4);
        spawnPetals(extraCount, true);
      }

      // Smoothly decay the scroll momentum effect
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        scrollDeltaRef.current = 0;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  // Set up & resize Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateDimensions = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      widthRef.current = width;
      heightRef.current = height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
    };

    window.addEventListener('resize', updateDimensions);
    updateDimensions();

    // Initial load population
    spawnPetals(Math.floor(intensity * 0.65), false);

    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  // Track & clamp active petal intensity limit changes dynamically
  useEffect(() => {
    const currentCount = petalsRef.current.length;
    if (currentCount > intensity) {
      petalsRef.current = petalsRef.current.slice(0, intensity);
    } else if (currentCount < intensity * 0.3) {
      spawnPetals(Math.floor(intensity * 0.45), false);
    }
  }, [intensity]);

  // Handle species filters
  useEffect(() => {
    // Clear old elements to morph cleanly to new selection
    petalsRef.current = [];
    spawnPetals(Math.floor(intensity * 0.5), false);
  }, [activeSpecies]);

  // Helper: spawn new petals (strictly capped at 300 leaves)
  const spawnPetals = (count: number, onlyAtTop = false) => {
    const width = widthRef.current;
    const height = heightRef.current;

    const currentCount = petalsRef.current.length;
    const allowedToSpawn = Math.min(count, 300 - currentCount);
    if (allowedToSpawn <= 0) return;

    for (let i = 0; i < allowedToSpawn; i++) {
      // Pick a random style based on activeSpecies filter
      let choice = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      if (activeSpecies !== 'all') {
        const match = PALETTE.find(p => p.shape === activeSpecies);
        if (match) choice = match;
      }

      const isLeftToRightWind = scrollDeltaRef.current > 0;
      const sizeValue = Math.random() * 12 + 6; // 6px to 18px

      const newPetal: Petal = {
        id: Math.random() + Date.now(),
        x: Math.random() * width,
        y: onlyAtTop ? -20 : Math.random() * (height + 100) - 50,
        size: sizeValue,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.04,
        speedX: (Math.random() * 1.5 - 0.6) + (scrollDeltaRef.current * 0.1),
        speedY: Math.random() * 1.2 + 0.8, // general falling rate
        opacity: Math.random() * 0.35 + 0.45, // 0.45 to 0.8 opacity for soft visual layering
        color: choice.color,
        shape: choice.shape,
        swayFrequency: Math.random() * 0.015 + 0.005,
        swayAmplitude: Math.random() * 40 + 15,
        swayPhase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.6 + 0.4, // speed scale and blur scale
      };

      petalsRef.current.push(newPetal);
    }
  };

  // Trigger temporary gorgeous wind gust event!
  const triggerGust = () => {
    setGustStrength(35);
    // Spawn immediate burst of petals
    spawnPetals(25, true);

    // Slowly decay gust strength
    let age = 35;
    const interval = setInterval(() => {
      age *= 0.85;
      if (age < 0.5) {
        setGustStrength(0);
        clearInterval(interval);
      } else {
        setGustStrength(age);
      }
    }, 100);
  };

  // Main Canvas Render Loop
  useEffect(() => {
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = widthRef.current;
      const height = heightRef.current;

      // Clear with elegant slight transparency to simulate organic trailing
      ctx.clearRect(0, 0, width, height);

      // Loop over petals and trace their coordinate physics
      let activePetals = petalsRef.current;
      const scrollForce = scrollDeltaRef.current; // accelerates gravity and spin

      activePetals.forEach((petal) => {
        // Core vertical flow incorporating gravity, gust strength, and scroll speed
        const verticalForce = petal.speedY * petal.depth + (Math.abs(scrollForce) * 0.35) + (gustStrength * 0.08);
        petal.y += verticalForce;

        // Core horizontal sway utilizing math sine waves + wind elements
        petal.swayPhase += petal.swayFrequency;
        const swayForce = Math.sin(petal.swayPhase) * (petal.swayAmplitude * 0.02) * petal.depth;
        const windDrift = (scrollForce * 0.12) + (gustStrength * 0.28);
        petal.x += petal.speedX + swayForce + windDrift;

        // Custom spin matching vertical movement velocity
        petal.angle += petal.spin + (scrollForce * 0.005) + (gustStrength * 0.01);

        // Bounds wrapping or recycling to top
        if (petal.y > height + 60) {
          petal.y = -30;
          petal.x = Math.random() * width;
          petal.opacity = Math.random() * 0.35 + 0.45;
        }
        if (petal.x < -60) {
          petal.x = width + 30;
        } else if (petal.x > width + 60) {
          petal.x = -30;
        }

        // Draw individual unique shapes using custom paths
        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate(petal.angle);
        ctx.globalAlpha = petal.opacity;

        // Add soft inner/outer colored bloom shadows
        ctx.shadowColor = petal.color;
        ctx.shadowBlur = petal.depth > 0.75 ? 8 : 2;

        const size = petal.size * petal.depth;

        switch (petal.shape) {
          case 'rose': {
            // Rounded heavy teardrop velvet shape
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.quadraticCurveTo(size * 0.9, -size * 0.5, size * 0.5, size * 0.6);
            ctx.quadraticCurveTo(0, size * 1.3, -size * 0.5, size * 0.6);
            ctx.quadraticCurveTo(-size * 0.9, -size * 0.5, 0, -size);
            ctx.closePath();
            ctx.fillStyle = petal.color;
            ctx.fill();
            break;
          }
          case 'lavender': {
            // Lanceolate narrow elegant violet lavender leaf
            ctx.beginPath();
            ctx.moveTo(0, -size * 1.6);
            ctx.quadraticCurveTo(size * 0.34, -size * 0.6, size * 0.34, size * 0.4);
            ctx.quadraticCurveTo(0, size * 1.6, -size * 0.34, size * 0.4);
            ctx.quadraticCurveTo(-size * 0.34, -size * 0.6, 0, -size * 1.6);
            ctx.closePath();
            ctx.fillStyle = petal.color;
            ctx.fill();

            // Accent vein line
            ctx.beginPath();
            ctx.moveTo(0, -size * 1.2);
            ctx.lineTo(0, size * 0.8);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
            break;
          }
          case 'cherry': {
            // Heart-shaped notched sakura blossom petal
            ctx.beginPath();
            ctx.moveTo(0, size);
            ctx.bezierCurveTo(-size * 1.1, size * 0.3, -size * 0.9, -size * 0.8, -size * 0.25, -size * 0.85);
            ctx.lineTo(0, -size * 0.45);
            ctx.lineTo(size * 0.25, -size * 0.85);
            ctx.bezierCurveTo(size * 0.9, -size * 0.85, size * 1.1, size * 0.3, 0, size);
            ctx.closePath();
            ctx.fillStyle = petal.color;
            ctx.fill();
            break;
          }
          case 'mimosa': {
            // Small fluffy spheres grouped dynamically
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2);
            ctx.fillStyle = petal.color;
            ctx.fill();
            
            // tiny second dot for fluffy texture
            ctx.beginPath();
            ctx.arc(size * 0.4, size * 0.3, size * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = '#fef08a'; // bright gold accent highlight
            ctx.fill();
            break;
          }
          case 'marigold': {
            // Ruffled oblong fan petal
            ctx.beginPath();
            ctx.moveTo(0, size * 1.1);
            ctx.bezierCurveTo(-size * 0.6, size * 0.7, -size, -size * 0.1, -size * 0.7, -size * 0.7);
            ctx.quadraticCurveTo(-0.35, -size * 1.1, 0, -size * 0.8);
            ctx.quadraticCurveTo(size * 0.35, -size * 1.1, size * 0.7, -size * 0.7);
            ctx.bezierCurveTo(size, -size * 0.1, size * 0.6, size * 0.7, 0, size * 1.1);
            ctx.closePath();
            ctx.fillStyle = petal.color;
            ctx.fill();
            break;
          }
          case 'hydrangea': {
            // Symmetrical four-lobed flower cluster shape
            ctx.beginPath();
            for (let angleDir = 0; angleDir < Math.PI * 2; angleDir += Math.PI / 2) {
              const xLobe = Math.cos(angleDir) * size * 0.9;
              const yLobe = Math.sin(angleDir) * size * 0.9;
              ctx.arc(xLobe, yLobe, size * 0.55, 0, Math.PI * 2);
            }
            ctx.fillStyle = petal.color;
            ctx.fill();

            // center pistil point
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            break;
          }
          default: {
            // Eucalyptus standard green leaf
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.quadraticCurveTo(size * 0.75, 0, 0, size);
            ctx.quadraticCurveTo(-size * 0.75, 0, 0, -size);
            ctx.closePath();
            ctx.fillStyle = petal.color;
            ctx.fill();
            break;
          }
        }

        ctx.restore();
      });

      setLeafCount(activePetals.length);
      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [gustStrength, activeSpecies]);

  return (
    <>
      {/* Absolute Full Screen Layer overlay (pointer-events-none so users can engage widgets) */}
      <div className="fixed inset-0 pointer-events-none z-30 select-none overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block w-full h-full pointer-events-none"
        />
      </div>

      {/* Control overlay board - Elegant natural slide drawer on left edge */}
      <div className="fixed bottom-24 left-6 z-40 flex flex-col items-start gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="interactive-bloom p-3.5 rounded-full bg-[#1e2020]/95 border border-[#c9897a]/35 text-[#e2bfb6] hover:text-[#e6e2dc] hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl flex items-center gap-2 group cursor-pointer backdrop-blur-md"
          title="Chroma Wind Control Panel"
        >
          <Wind size={16} className={`${gustStrength > 0 ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
          <span className="font-mono text-[9px] tracking-[0.2em] font-medium uppercase hidden md:inline">
            CHROMA WIND
          </span>
          {leafCount > 0 && (
            <span className="bg-[#c9897a]/20 border border-[#c9897a]/30 text-[8px] font-mono px-1.5 py-0.5 rounded-full text-[#e2bfb6]">
              {leafCount}
            </span>
          )}
        </button>

        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="w-72 bg-[#1e2020]/95 border border-[#c9897a]/20 backdrop-blur-md p-5 rounded-xl shadow-2xl flex flex-col gap-4 text-left"
            >
              <div className="border-b border-[#c9897a]/15 pb-2.5">
                <span className="font-mono text-[9px] tracking-[0.25em] text-[#c9897a] uppercase block">
                  • WIND CONTROLLER •
                </span>
                <p className="font-serif italic text-sm text-stone-300 mt-1">
                  Adjust Falling Petals Space
                </p>
              </div>

              {/* Gust breeze manual trigger */}
              <div className="space-y-1.5">
                <button
                  onClick={triggerGust}
                  className="w-full py-2 rounded-lg bg-[#c9897a]/15 border border-[#c9897a]/35 hover:bg-[#c9897a] hover:text-[#121414] text-[10px] uppercase font-mono tracking-wider font-semibold text-[#e2bfb6] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={12} />
                  RELEASE GUST OF WIND
                </button>
              </div>

              {/* Spiciness Filter: specific flower choices */}
              <div className="space-y-2">
                <label className="font-mono text-[9px] tracking-wider text-stone-400 uppercase">
                  ACTIVE BOTANY CONCENTRATE:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['all', 'rose', 'lavender', 'cherry', 'marigold', 'hydrangea'] as const).map((sp) => {
                    const active = activeSpecies === sp;
                    return (
                      <button
                        key={sp}
                        onClick={() => setActiveSpecies(sp)}
                        className={`py-1.5 px-2 rounded text-[9px] font-mono uppercase tracking-wider text-center transition-all ${
                          active
                            ? 'bg-[#c9897a] text-[#121414] font-bold'
                            : 'bg-stone-900 border border-stone-850 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {sp}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Volume Slider (Strictly capped at 300 leaves max) */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] font-mono tracking-wider text-stone-400 uppercase">
                  <span>OCCURRENCE CAPACITY</span>
                  <span className="text-[#c9897a] font-bold">{Math.min(intensity, 300)} LEAVES</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  value={Math.min(intensity, 300)}
                  onChange={(e) => setIntensity(Math.min(Number(e.target.value), 300))}
                  className="w-full h-1 bg-stone-900 rounded accent-[#c9897a]"
                />
              </div>

              <div className="text-[8px] font-mono text-stone-500/80 uppercase leading-snug bg-black/30 p-2 rounded border border-stone-900">
                🌱 Scrolling drifts petals sideways. Accelerated momentum decays organically when movement pauses.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
