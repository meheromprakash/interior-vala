"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { PROJECTS_DATA } from "@/data/studio";
import { Reveal } from "@/components/MotionPrimitives";

export function Projects() {
  const items = PROJECTS_DATA.items;

  return (
    <section
      id="projects"
      className="bg-[#EAE6DD] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
                  {PROJECTS_DATA.eyebrow}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-4xl leading-[1.08] font-normal text-[#252821] sm:text-5xl lg:text-[3.5rem]">
                {PROJECTS_DATA.heading}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <p className="text-xs tracking-[0.14em] uppercase text-[#77766E]">
              {PROJECTS_DATA.note}
            </p>
          </Reveal>
        </div>

        {/* Editorial Masonry-Inspired Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Tile 1 - Tall Left */}
          <Reveal className="md:col-span-7">
            <ProjectTile item={items[0]} aspectClass="aspect-[4/3] md:aspect-[16/11]" />
          </Reveal>

          {/* Tile 2 - Right */}
          <Reveal delay={0.08} className="md:col-span-5">
            <ProjectTile item={items[1]} aspectClass="aspect-[4/3] md:aspect-[4/5]" />
          </Reveal>

          {/* Tile 3 - Left */}
          <Reveal className="md:col-span-5">
            <ProjectTile item={items[2]} aspectClass="aspect-[4/3] md:aspect-[4/5]" />
          </Reveal>

          {/* Tile 4 - Right Wide */}
          <Reveal delay={0.08} className="md:col-span-7">
            <ProjectTile item={items[3]} aspectClass="aspect-[4/3] md:aspect-[16/11]" />
          </Reveal>

          {/* Tile 5 - Wide Left */}
          <Reveal className="md:col-span-7">
            <ProjectTile item={items[4]} aspectClass="aspect-[4/3] md:aspect-[16/10]" />
          </Reveal>

          {/* Tile 6 - Right */}
          <Reveal delay={0.08} className="md:col-span-5">
            <ProjectTile item={items[5]} aspectClass="aspect-[4/3] md:aspect-[4/4]" />
          </Reveal>
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.12}>
          <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[#252821]/12 pt-10 sm:flex-row">
            <p className="font-serif text-xl italic text-[#252821]/80 sm:text-2xl">
              Explore daily design notes, material palettes, and residential inspiration.
            </p>
            <a
              href={PROJECTS_DATA.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-3 bg-[#354238] px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F5F0] transition-colors duration-300 hover:bg-[#252821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              <span>{PROJECTS_DATA.cta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectTile({
  item,
  aspectClass,
}: {
  item: (typeof PROJECTS_DATA.items)[number];
  aspectClass: string;
}) {
  return (
    <a
      href={PROJECTS_DATA.cta.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full overflow-hidden bg-[#dcd6cb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle resting gradient + hover overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1a1c17]/75 via-[#252821]/15 to-transparent transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#252821]/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Tile Text & Arrow */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
          <div>
            <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#EAE6DD]/85">
              {item.category}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-normal text-white sm:text-[1.75rem]">
              {item.title}
            </h3>
          </div>

          <span className="inline-flex h-10 w-10 items-center justify-center border border-white/40 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#252821]">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}
