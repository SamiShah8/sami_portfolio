import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

export default function GlowingFlowerScroll() {
  const [windowWidth, setWindowWidth] = useState(1200);
  const { scrollYProgress } = useScroll();
  
  // Create beautiful spring-smoothed values for animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate rotation, scale, and glowing intensity based on scroll progress
  const rotation = useTransform(smoothProgress, [0, 1], [0, 360]);
  const flowerScale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.1, 1.4]);
  const bloomOpacity = useTransform(smoothProgress, [0, 0.15, 0.9, 1], [0.3, 0.9, 0.9, 1]);
  const glowShadow = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [
      'drop-shadow(0 0 4px rgba(201, 137, 122, 0.3))',
      'drop-shadow(0 0 12px rgba(201, 137, 122, 0.7))',
      'drop-shadow(0 0 24px rgba(201, 137, 122, 1.0))'
    ]
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Generate background floating petals that react to scroll with parallax speeds
  const positions = [
    { top: '15%', left: '8%', parallax: -0.2, scale: 0.8, rotateDir: 1 },
    { top: '35%', left: '85%', parallax: 0.3, scale: 1.1, rotateDir: -1 },
    { top: '55%', left: '5%', parallax: -0.15, scale: 0.9, rotateDir: 1 },
    { top: '75%', left: '92%', parallax: 0.25, scale: 1.0, rotateDir: -1 },
    { top: '90%', left: '12%', parallax: -0.1, scale: 0.75, rotateDir: 1 },
  ];

  return (
    <>
      {/* Background Floating/Drifting Glowing Petals & Starlets */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {positions.map((pos, idx) => {
          // Custom useTransform hook for each petal's scroll-based position offset
          // to create a depth layout parallax effect
          const yOffset = useTransform(smoothProgress, [0, 1], [0, pos.parallax * windowWidth * 0.5]);
          const rotVal = useTransform(smoothProgress, [0, 1], [0, pos.rotateDir * 180]);

          return (
            <motion.div
              key={idx}
              style={{
                position: 'absolute',
                top: pos.top,
                left: pos.left,
                y: yOffset,
                rotate: rotVal,
                scale: pos.scale,
              }}
              className="opacity-20 hover:opacity-50 transition-opacity duration-700"
            >
              {/* Elegant stylized simple line-art flower petal and stamen */}
              <svg
                width="80"
                height="80"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-rose-gold/40"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(201, 137, 122, 0.45))'
                }}
              >
                <path
                  d="M50 15 C45 35, 25 35, 25 50 C25 65, 45 65, 50 85 C55 65, 75 65, 75 50 C75 35, 55 35, 50 15 Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="50" cy="50" r="4" fill="currentColor" className="opacity-70" />
                <path d="M50 50 L50 25 M50 50 L68 38 M50 50 L68 62 M50 50 L32 62 M50 50 L32 38" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 1" />
              </svg>
            </motion.div>
          );
        })}
      </div>

      {/* Persistent Circular "Scroll-to-Bloom Orchid/Lotus Indicator" */}
      <motion.div
         id="scroll-flower-accent"
         fixed="true"
         className="fixed bottom-8 right-8 z-50 flex flex-col items-center justify-center p-3 rounded-full bg-bg-dark/95 border border-primary-gold/30 backdrop-blur-md cursor-pointer group shadow-2xl"
         whileHover={{ scale: 1.05, borderColor: 'var(--primary-gold)' }}
         initial={{ opacity: 0, scale: 0.7 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 1 }}
         onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
       >
         <div className="relative w-14 h-14 flex items-center justify-center">
           {/* Circular progress track outline */}
           <svg className="absolute inset-0 w-full h-full transform -rotate-90">
             <circle
               cx="28"
               cy="28"
               r="24"
               stroke="currentColor"
               className="text-primary-gold/15"
               strokeWidth="1.5"
               fill="transparent"
             />
             <motion.circle
               cx="28"
               cy="28"
               r="24"
               stroke="currentColor"
               className="text-primary-gold"
               strokeWidth="2.5"
               fill="transparent"
               strokeDasharray="150.7" // 2 * pi * r (2 * 3.14 * 24)
               style={{
                 strokeDashoffset: useTransform(smoothProgress, [0, 1], [150.7, 0])
               }}
               strokeLinecap="round"
             />
           </svg>
 
           {/* Golden Rotating & Glowing Flower Bloom */}
           <motion.div
             style={{
               rotate: rotation,
               scale: flowerScale,
               opacity: bloomOpacity,
               filter: glowShadow
             }}
             className="w-8 h-8 text-primary-gold flex items-center justify-center"
           >
             <svg
               viewBox="0 0 100 100"
               fill="none"
               xmlns="http://www.w3.org/2000/svg"
               className="w-full h-full"
             >
               {/* Multi-layered organic orchid shape */}
               <g stroke="currentColor" strokeWidth="3">
                 {/* Petal set 1 (North-South, East-West) */}
                 <path d="M50 5 C56 25, 75 25, 75 50 C75 75, 56 75, 50 95 C44 75, 25 75, 25 50 C25 25, 44 25, 50 5 Z" />
                 {/* Petal set 2 rotated (Diagonals) */}
                 <path d="M18 18 C30 30, 48 11, 71 29 C94 47, 70 70, 82 82 C70 70, 30 80, 29 71 C28 62, 6 6, 18 18 Z" transform="rotate(45, 50, 50)" />
               </g>
               <circle cx="50" cy="50" r="10" fill="currentColor" />
               <circle cx="50" cy="50" r="13" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
             </svg>
           </motion.div>
         </div>
 
         {/* Discreet elegant scroll text helper */}
         <span className="text-[9px] tracking-[0.25em] text-primary-gold/85 font-mono mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -top-8 uppercase whitespace-nowrap bg-bg-dark/95 px-2 py-0.5 rounded border border-primary-gold/25">
           Go To Top
         </span>
       </motion.div>
    </>
  );
}
