"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ABOUT_DATA } from "@/data/studio";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="bg-[#F7F5F0] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Editorial Residential Interior Photograph */}
          <div className="lg:col-span-6">
            <ImageReveal className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAE6DD]">
              <Image
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </ImageReveal>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
                  {ABOUT_DATA.eyebrow}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-serif text-4xl leading-[1.08] font-normal text-[#252821] sm:text-5xl lg:text-[3.5rem]">
                {ABOUT_DATA.headingLines.map((line, index) => (
                  <span
                    key={line}
                    className={`block ${
                      index === 2 ? "italic text-[#9A8465]" : ""
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 space-y-5 border-l border-[#9A8465]/40 pl-6 text-base leading-relaxed text-[#77766E] sm:text-[17px]">
                {ABOUT_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10">
                <a
                  href={ABOUT_DATA.cta.href}
                  className="group inline-flex items-center gap-3 border-b border-[#252821] pb-2 text-xs font-medium tracking-[0.2em] uppercase text-[#252821] transition-colors duration-300 hover:border-[#9A8465] hover:text-[#9A8465] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
                >
                  <span>{ABOUT_DATA.cta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
