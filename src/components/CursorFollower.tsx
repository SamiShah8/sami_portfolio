import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CursorFollower() {
  const [isMobile, setIsMobile] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [activeState, setActiveState] = useState<'heart' | 'star'>('heart');
  const [isHovering, setIsHovering] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Motion values for smooth raw mouse-tracking coordination
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Settings for standard luxury soft spring-follow movement
  const springSettings = { stiffness: 220, damping: 28, mass: 0.35 };
  const cursorX = useSpring(mouseX, springSettings);
  const cursorY = useSpring(mouseY, springSettings);

  useEffect(() => {
    // Check if device is touch-first / mobile
    const checkMobile = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (!isVisible) setIsVisible(true);

      // Moving custom cursor -> show love/heart shape active
      setActiveState('heart');

      // Clear previous timeout and set new one to detect "placing" it (stopping movement)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        // When user stops moving ("places it"), show star icon
        setActiveState('star');
      }, 350); // 350ms of quietude counts as "placed"

      // Check if hovering interactive items
      const targetEl = e.target as HTMLElement | null;
      if (targetEl) {
        const isInteractive = 
          targetEl.tagName === 'A' || 
          targetEl.tagName === 'BUTTON' || 
          targetEl.closest('a') !== null || 
          targetEl.closest('button') !== null ||
          targetEl.closest('[role="button"]') !== null ||
          targetEl.id === 'scroll-flower-accent' ||
          targetEl.classList.contains('interactive-bloom') ||
          targetEl.closest('.curation-card') !== null ||
          targetEl.closest('.flower-card') !== null;
          
        if (isInteractive) {
          setIsHovering(true);
          // If hovering, it represents a placed interaction - force star!
          setActiveState('star');
        } else {
          setIsHovering(false);
        }
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('mouseenter', handleMouseEnter);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isMobile, isVisible, mouseX, mouseY]);

  if (isMobile) return null;

  const currentIcon = activeState; // 'heart' or 'star'

  return (
    <>
      {/* Outer follow glow-petal container */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isVisible ? (isHovering ? 1.6 : 1.1) : 0,
          opacity: isVisible ? 0.9 : 0,
          rotate: currentIcon === 'star' ? 180 : 0,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-50 flex items-center justify-center text-[#c9897a]"
      >
        <span 
          className="relative block w-6 h-6 flex items-center justify-center"
          style={{
            filter: isHovering 
              ? 'drop-shadow(0 0 10px rgba(201, 137, 122, 0.95))'
              : 'drop-shadow(0 0 4px rgba(201, 137, 122, 0.4))'
          }}
        >
          {currentIcon === 'heart' ? (
            /* Heart SVG for moving state */
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-[#c9897a] transition-all duration-300"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            /* Star SVG for stationary / hovered state */
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-[#e2bfb6] transition-all duration-300 animate-pulse"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          )}
        </span>
      </motion.div>

      {/* Tiny immediate microdot at precise cursor origin */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isVisible ? (isHovering ? 0.3 : 1) : 0,
          opacity: isVisible ? 1 : 0,
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#e2bfb6] rounded-full pointer-events-none z-50"
      />
    </>
  );
}
