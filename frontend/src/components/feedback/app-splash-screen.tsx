'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AppStrings } from '@/constants/app-strings';

const SPLASH_DURATION_MS = 1450;

export function AppSplashScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : SPLASH_DURATION_MS;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading ${AppStrings.brand.name}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#061515] text-white"
        >
          {/* Expanding color-shading bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.85, 0.55], scale: [0.3, 1.25, 1.1] }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,_rgba(20,184,166,0.52)_0%,_rgba(15,118,110,0.28)_42%,_rgba(6,21,21,0)_72%)]"
          />

          {/* Secondary warm-mint accent shading wash */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5, x: -40, y: 40 }}
            animate={{ opacity: [0, 0.45, 0.25], scale: [0.5, 1.15, 1], x: 0, y: 0 }}
            transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[#5EEAD4]/25 blur-[80px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Soft expanding halo ring */}
            <div className="relative flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: [0, 0.55, 0], scale: [0.85, 1.55, 1.85] }}
                transition={{
                  duration: 1.05,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute h-24 w-24 rounded-[28px] border border-[#5EEAD4]/70"
              />

              {/* Real generated logo with color pop & light sheen reveal */}
              <motion.div
                initial={{
                  scale: 0.72,
                  opacity: 0,
                  filter: 'grayscale(100%) brightness(0.65)',
                }}
                animate={{
                  scale: [0.72, 1.06, 1],
                  opacity: 1,
                  filter: 'grayscale(0%) brightness(1.04)',
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative h-24 w-24 overflow-hidden rounded-[26px] shadow-[0_24px_64px_-14px_rgba(20,184,166,0.6)] ring-1 ring-white/25"
              >
                <Image
                  src="/images/app-icon.png"
                  alt={AppStrings.brand.name}
                  width={96}
                  height={96}
                  priority
                  className="h-full w-full object-cover"
                />

                {/* Glossy diagonal sheen sweep */}
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-140%', skewX: -20, opacity: 0 }}
                  animate={{ x: '180%', skewX: -20, opacity: [0, 0.7, 0] }}
                  transition={{
                    duration: 0.75,
                    delay: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
              </motion.div>
            </div>

            {/* Wordmark with subtle teal color shading reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '-0.02em' }}
              transition={{
                duration: 0.65,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 text-center"
            >
              <h1 className="bg-gradient-to-r from-white via-[#CCFBF1] to-[#5EEAD4] bg-clip-text text-3xl font-bold text-transparent sm:text-[2.15rem]">
                {AppStrings.brand.name}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.72, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-2 text-xs font-medium uppercase tracking-[0.26em] text-[#CCFBF1]"
            >
              {AppStrings.brand.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
