import { ReactNode, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const URUK_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Razor-thin metallic gold scroll progress hairline fixed at the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2px] z-[60] origin-left rtl:origin-right pointer-events-none bg-gradient-to-r from-[#B78F3A] via-[#DBB96B] to-[#E6D4A7]"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  once?: boolean;
}

/**
 * Smooth cinematic viewport reveal using compositor-only transforms and opacity.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  scale = 0.985,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: URUK_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  parallaxOffset?: number;
  zoomFrom?: number;
  zoomTo?: number;
}

/**
 * Continuous scroll-linked depth parallax and subtle zoom frame for studio photography.
 */
export function ScrollParallaxFrame({
  children,
  className = '',
  innerClassName = '',
  parallaxOffset = 36,
  zoomFrom = 1.08,
  zoomTo = 1.0,
}: ScrollParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [zoomFrom, zoomTo, zoomFrom * 0.97]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className={`w-full h-full will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
