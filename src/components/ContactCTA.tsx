"use client";

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { BRAND, CONTACT_DATA } from "@/data/studio";
import { InstagramIcon } from "@/components/InstagramIcon";
import { Reveal } from "@/components/MotionPrimitives";

export function ContactCTA() {
  return (
    <section
      id="contact"
      className="bg-[#F7F5F0] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-5xl px-6 text-center sm:px-10 lg:px-12">
        <Reveal>
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
              {CONTACT_DATA.eyebrow}
            </p>
            <span className="h-px w-8 bg-[#9A8465]" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.08] font-normal text-[#252821] sm:text-5xl lg:text-[3.75rem]">
            {CONTACT_DATA.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#77766E] sm:text-lg">
            {CONTACT_DATA.supportingText}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CONTACT_DATA.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#354238] px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#F7F5F0] transition-colors duration-300 hover:bg-[#252821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{CONTACT_DATA.primaryCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={CONTACT_DATA.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-[#252821]/25 px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#252821] transition-colors duration-300 hover:border-[#252821] hover:bg-[#EAE6DD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              <span>{CONTACT_DATA.secondaryCta.label}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.26}>
          <div className="mt-14 grid grid-cols-1 divide-y divide-[#252821]/10 border-y border-[#252821]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-2 py-8 transition-colors hover:bg-[#EAE6DD]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <MessageCircle
                className="h-5 w-5 text-[#9A8465]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#77766E]">
                WhatsApp Business
              </span>
              <span className="font-serif text-xl text-[#252821] group-hover:text-[#9A8465]">
                {BRAND.whatsappDisplay}
              </span>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-2 py-8 transition-colors hover:bg-[#EAE6DD]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
            >
              <InstagramIcon
                className="h-5 w-5 text-[#9A8465]"
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#77766E]">
                Instagram
              </span>
              <span className="font-serif text-xl text-[#252821] group-hover:text-[#9A8465]">
                {BRAND.instagramHandle}
              </span>
            </a>

            <div className="flex flex-col items-center justify-center gap-2 py-8">
              <MapPin
                className="h-5 w-5 text-[#9A8465]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#77766E]">
                Studio Location
              </span>
              <span className="font-serif text-xl text-[#252821]">
                {BRAND.shortLocation}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
