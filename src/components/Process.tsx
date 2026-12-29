"use client";

import { PROCESS_DATA } from "@/data/studio";
import { Reveal } from "@/components/MotionPrimitives";

export function Process() {
  return (
    <section
      id="process"
      className="bg-[#F7F5F0] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
                {PROCESS_DATA.eyebrow}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-serif text-4xl leading-[1.08] font-normal text-[#252821] sm:text-5xl lg:text-[3.5rem]">
              {PROCESS_DATA.heading}
            </h2>
          </Reveal>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop connecting horizontal line */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-px bg-[#252821]/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-10 border-l border-[#252821]/15 pl-8 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:pl-0">
            {PROCESS_DATA.steps.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={0.08 * idx}
                className="relative"
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[37px] h-2.5 w-2.5 rounded-full border border-[#9A8465] bg-[#F7F5F0] lg:hidden"
                />

                {/* Desktop timeline node */}
                <div className="mb-8 hidden items-center lg:flex">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center border border-[#252821]/20 bg-[#F7F5F0] font-serif text-lg text-[#9A8465]">
                    {step.number}
                  </span>
                </div>

                <span className="font-serif text-2xl text-[#9A8465] lg:hidden">
                  {step.number}
                </span>

                <h3 className="mt-2 font-serif text-2xl font-normal text-[#252821] lg:mt-0 sm:text-[1.65rem]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#77766E] sm:text-base">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
