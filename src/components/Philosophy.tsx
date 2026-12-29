"use client";

import { Armchair, Lightbulb, Ruler } from "lucide-react";
import { PHILOSOPHY_DATA, type PhilosophyPrinciple } from "@/data/studio";
import { Reveal } from "@/components/MotionPrimitives";

const ICON_MAP: Record<PhilosophyPrinciple["icon"], typeof Lightbulb> = {
  lightbulb: Lightbulb,
  armchair: Armchair,
  ruler: Ruler,
};

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="bg-[#354238] py-24 text-[#F7F5F0] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#EAE6DD]/80">
                {PHILOSOPHY_DATA.eyebrow}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-serif text-4xl leading-[1.1] font-normal text-white sm:text-5xl lg:text-[3.5rem]">
              {PHILOSOPHY_DATA.heading}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PHILOSOPHY_DATA.principles.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.number}
                delay={0.1 * (idx + 1)}
                className="flex flex-col justify-between py-10 md:px-8 md:py-12 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-[#9A8465]">
                      {item.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#EAE6DD]/75"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-8 font-serif text-2xl font-normal text-white sm:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#EAE6DD]/80 sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div
                  className="mt-10 h-px w-10 bg-[#9A8465]/60"
                  aria-hidden="true"
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
