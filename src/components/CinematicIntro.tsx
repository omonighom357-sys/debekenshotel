import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOTEL_BRAND } from '@/src/data/hotelData';

interface CinematicIntroProps {
  isVisible: boolean;
  onComplete: () => void;
}

export function CinematicIntro({ isVisible, onComplete }: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const exitDelay = prefersReducedMotion ? 1050 : 3200;
    const finishDelay = prefersReducedMotion ? 1400 : 3950;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, exitDelay);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, finishDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [isVisible, onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, prefersReducedMotion ? 120 : 320);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cinematic-intro"
          role="dialog"
          aria-modal="true"
          aria-label="De Bekens View Hotel Introduction"
          initial={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={
            exiting
              ? {
                  opacity: 0,
                  clipPath: prefersReducedMotion
                    ? 'inset(0% 0% 0% 0%)'
                    : 'inset(0% 0% 100% 0%)',
                }
              : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          }
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.25 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F5EF] px-6 text-center"
        >
          {/* Soft champagne radial illumination */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1.04 }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(233,223,201,0.55)_0%,rgba(248,245,239,0.85)_50%,rgba(248,245,239,1)_82%)]"
          />

          {/* Fine architectural hairline frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-5 border border-[#D8C7AB]/65 sm:inset-9"
          />

          {/* Restrained Skip Intro control */}
          <motion.button
            type="button"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="group absolute top-7 right-7 z-20 inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-[11px] font-medium tracking-[0.2em] text-[#393530] uppercase transition-colors hover:text-[#493020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020] sm:top-11 sm:right-11"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#A58A61] transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.button>

          {/* Centerpiece Reveal */}
          <div className="relative z-10 flex max-w-xl flex-col items-center">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.3 : 1.0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative mb-6 sm:mb-8"
            >
              <div className="relative h-32 w-32 overflow-hidden sm:h-40 sm:w-40">
                <img
                  src={HOTEL_BRAND.logoUrl}
                  alt={HOTEL_BRAND.name}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-140%' }}
                    animate={{ x: '160%' }}
                    transition={{
                      delay: 0.7,
                      duration: 1.3,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F8F5EF]/55 to-transparent"
                  />
                )}
              </div>
            </motion.div>

            {/* Staggered Masked Editorial Type */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: prefersReducedMotion ? 0 : '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0.1 : 0.75,
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[11px] font-medium tracking-[0.34em] text-[#A58A61] uppercase sm:text-xs"
              >
                WELCOME TO
              </motion.p>
            </div>

            <div className="mt-2.5 overflow-hidden">
              <motion.h1
                initial={{ y: prefersReducedMotion ? 0 : '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0.15 : 0.98,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-serif text-3xl font-light tracking-[0.06em] text-[#493020] sm:text-4xl md:text-5xl"
              >
                DE BEKENS VIEW HOTEL
              </motion.h1>
            </div>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                delay: prefersReducedMotion ? 0.2 : 1.3,
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="my-4 h-px w-20 origin-center bg-[#D8C7AB] sm:my-5 sm:w-28"
            />

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: prefersReducedMotion ? 0 : '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0.25 : 1.5,
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-serif text-lg font-light italic tracking-wide text-[#393530] sm:text-xl"
              >
                Comfortable Stay. Affordable Luxury.
              </motion.p>
            </div>
          </div>

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.1, ease: 'linear' }}
              className="absolute bottom-5 left-5 right-5 h-px origin-left bg-[#A58A61]/55 sm:bottom-9 sm:left-9 sm:right-9"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
