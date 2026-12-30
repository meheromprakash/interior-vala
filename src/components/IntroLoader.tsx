"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND, HERO_DATA } from "@/data/studio";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(18);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let minTimeElapsed = false;
    let assetsReady = false;
    let finished = false;

    const tryDismiss = () => {
      if (finished) return;
      if (minTimeElapsed && assetsReady) {
        finished = true;
        setProgress(100);
        window.setTimeout(() => {
          setIsVisible(false);
        }, prefersReducedMotion ? 100 : 280);
      }
    };

    // Smoothly advance progress while assets load
    const progressInterval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        const step = prev < 60 ? 8 : 3;
        return Math.min(92, prev + step);
      });
    }, 120);

    // Minimum editorial intro duration so the animation isn't jarring
    const minTimer = window.setTimeout(() => {
      minTimeElapsed = true;
      tryDismiss();
    }, prefersReducedMotion ? 350 : 1750);

    // Safety cap so slow networks never trap the user
    const maxTimer = window.setTimeout(() => {
      assetsReady = true;
      minTimeElapsed = true;
      tryDismiss();
    }, 3600);

    // Preload hero photograph & wait for document load
    let heroImgLoaded = false;
    let docLoaded = document.readyState === "complete";

    const checkAssets = () => {
      if (heroImgLoaded && docLoaded) {
        assetsReady = true;
        tryDismiss();
      }
    };

    const heroImg = new window.Image();
    heroImg.src = HERO_DATA.image;
    if (heroImg.complete) {
      heroImgLoaded = true;
    } else {
      heroImg.onload = () => {
        heroImgLoaded = true;
        checkAssets();
      };
      heroImg.onerror = () => {
        heroImgLoaded = true;
        checkAssets();
      };
    }

    const onWindowLoad = () => {
      docLoaded = true;
      checkAssets();
    };

    if (!docLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    } else {
      checkAssets();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearInterval(progressInterval);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onWindowLoad);
    };
  }, [isVisible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Loading INTERIORVALA"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.3 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.95, ease: EASE_LUXURY },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#354238] px-6 py-8 text-[#F7F5F0] sm:px-12 sm:py-10"
        >
          {/* Subtle architectural corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#9A8465]/25 sm:inset-8"
          />

          {/* Top Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_LUXURY }}
            className="relative z-10 flex items-center justify-between gap-2 text-[9px] tracking-[0.14em] uppercase text-[#EAE6DD]/75 sm:text-[10px] sm:tracking-[0.28em]"
          >
            <span>{BRAND.shortLocation}</span>
            <span>{BRAND.descriptor}</span>
          </motion.div>

          {/* Center Editorial Reveal */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            {/* Architectural vertical hairline */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.75, delay: 0.05, ease: EASE_LUXURY }}
              className="mb-7 h-10 w-px origin-top bg-[#9A8465]"
            />

            <div className="overflow-hidden">
              <motion.p
                initial={
                  prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: EASE_LUXURY }}
                className="font-serif text-[1.65rem] font-normal tracking-[0.16em] text-white sm:text-5xl sm:tracking-[0.22em] md:text-6xl md:tracking-[0.24em]"
              >
                {BRAND.name}
              </motion.p>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: EASE_LUXURY }}
              className="mt-4 font-serif text-lg italic text-[#EAE6DD]/90 sm:text-2xl"
            >
              {BRAND.positioning}
            </motion.p>

            {/* Minimal Progress Hairline */}
            <div className="mt-10 w-full max-w-[250px] sm:max-w-[290px]">
              <div className="h-px w-full overflow-hidden bg-white/15">
                <motion.div
                  className="h-full bg-[#9A8465]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-[9px] tracking-[0.14em] uppercase text-[#EAE6DD]/65 sm:text-[10px] sm:tracking-[0.2em]">
                <span>{BRAND.philosophy}</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Skip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#EAE6DD]/60"
          >
            <span>Curating Space</span>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="cursor-pointer border-b border-transparent pb-0.5 text-[#EAE6DD]/80 transition-colors hover:border-[#9A8465] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A8465]"
            >
              Skip Intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
