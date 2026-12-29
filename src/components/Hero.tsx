"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO_DATA } from "@/data/studio";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#252821] pt-28 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Background Architectural Photograph */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE_LUXURY }}
        className="absolute inset-0"
      >
        <Image
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle Editorial Overlay for Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1a1c17]/85 via-[#252821]/45 to-[#252821]/30"
        />
      </motion.div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUXURY }}
            className="mb-5 text-[11px] font-medium tracking-[0.28em] uppercase text-[#EAE6DD]/90 sm:text-xs"
          >
            {HERO_DATA.eyebrow}
          </motion.p>

          <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-white sm:text-6xl lg:text-[4.5rem]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EASE_LUXURY }}
              className="block"
            >
              {HERO_DATA.headlineLine1}
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38, ease: EASE_LUXURY }}
              className="block italic text-[#EAE6DD]"
            >
              {HERO_DATA.headlineLine2}
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EASE_LUXURY }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#EAE6DD]/90 sm:text-lg"
          >
            {HERO_DATA.supportingText}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE_LUXURY }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <a
              href={HERO_DATA.primaryCta.href}
              className="group inline-flex items-center gap-3 bg-[#F7F5F0] px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#252821] transition-colors duration-300 hover:bg-[#9A8465] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex items-center gap-2 border border-white/50 px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-white transition-colors duration-300 hover:border-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <span>{HERO_DATA.secondaryCta.label}</span>
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          aria-label="Scroll to About section"
          className="mt-14 inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-white/75 transition-colors hover:text-white sm:mt-16"
        >
          <span className="h-px w-8 bg-white/45" aria-hidden="true" />
          <span>Scroll</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
