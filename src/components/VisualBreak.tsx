"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { VISUAL_BREAK_DATA } from "@/data/studio";
import { Reveal } from "@/components/MotionPrimitives";

export function VisualBreak() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden bg-[#252821] py-28 sm:min-h-[76vh] sm:py-36"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="absolute -inset-y-12 inset-x-0"
      >
        <Image
          src={VISUAL_BREAK_DATA.image}
          alt={VISUAL_BREAK_DATA.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1c1f19]/58"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white sm:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl leading-[1.08] font-normal sm:text-6xl lg:text-[4rem]">
            {VISUAL_BREAK_DATA.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 font-serif text-xl italic text-[#EAE6DD] sm:text-2xl">
            {VISUAL_BREAK_DATA.supportingLine}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10">
            <a
              href={VISUAL_BREAK_DATA.cta.href}
              className="group inline-flex items-center gap-3 border border-white/60 bg-white/10 px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#252821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <span>{VISUAL_BREAK_DATA.cta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
