"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/studio";
import { Reveal } from "@/components/MotionPrimitives";

export function Services() {
  const [first, second, third, fourth] = SERVICES_DATA.items;

  return (
    <section
      id="services"
      className="bg-[#F7F5F0] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#252821]/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
                  {SERVICES_DATA.eyebrow}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-4xl leading-[1.08] font-normal text-[#252821] sm:text-5xl lg:text-[3.5rem]">
                {SERVICES_DATA.heading}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-[#77766E]">
              Design. Execution. Transformation. Tailored residential services
              crafted with proportion, warmth, and precision.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-20">
          {/* 01 - Wide */}
          <Reveal className="lg:col-span-7">
            <ServiceCard item={first} aspectClass="aspect-[16/11]" />
          </Reveal>

          {/* 02 - Offset Portrait */}
          <Reveal delay={0.1} className="lg:col-span-5 lg:mt-16">
            <ServiceCard item={second} aspectClass="aspect-[4/5]" />
          </Reveal>

          {/* 03 - Portrait */}
          <Reveal className="lg:col-span-5">
            <ServiceCard item={third} aspectClass="aspect-[4/5]" />
          </Reveal>

          {/* 04 - Offset Wide */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:mt-12">
            <ServiceCard item={fourth} aspectClass="aspect-[16/11]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  item,
  aspectClass,
}: {
  item: (typeof SERVICES_DATA.items)[number];
  aspectClass: string;
}) {
  return (
    <a
      href="#contact"
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#EAE6DD] ${aspectClass}`}
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#252821]/0 transition-colors duration-500 group-hover:bg-[#252821]/10"
        />
      </div>

      <div className="mt-6 flex items-start justify-between gap-4 border-b border-[#252821]/12 pb-6 transition-colors duration-300 group-hover:border-[#9A8465]">
        <div>
          <span className="text-[11px] font-medium tracking-[0.24em] text-[#9A8465]">
            {item.number}
          </span>
          <h3 className="mt-2 font-serif text-2xl font-normal text-[#252821] transition-colors duration-300 group-hover:text-[#9A8465] sm:text-[1.85rem]">
            {item.title}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#77766E]">
            {item.description}
          </p>
        </div>

        <span className="mt-7 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#252821]/15 text-[#252821] transition-all duration-300 group-hover:border-[#354238] group-hover:bg-[#354238] group-hover:text-[#F7F5F0]">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </a>
  );
}
