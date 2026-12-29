"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { BRAND, NAV_ITEMS } from "@/data/studio";
import { InstagramIcon } from "@/components/InstagramIcon";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="bg-[#354238] text-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-start">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A8465]"
            >
              <Image
                src="/logo.png"
                alt="INTERIORVALA logo"
                width={48}
                height={48}
                className="h-11 w-11 border border-[#9A8465]/40 object-cover sm:h-12 sm:w-12"
              />
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.22em] font-medium text-white sm:text-3xl">
                  {BRAND.name}
                </span>
                <span className="mt-1 text-[9px] tracking-[0.28em] uppercase text-[#EAE6DD]/70">
                  {BRAND.descriptor}
                </span>
              </div>
            </a>
            <p className="mt-6 max-w-sm font-serif text-xl italic text-[#EAE6DD]/90">
              {BRAND.positioning}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
              Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid grid-cols-2 gap-y-3 gap-x-6"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs tracking-[0.16em] uppercase text-[#EAE6DD]/80 transition-colors hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A8465]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Studio & Social */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#9A8465]">
              Connect
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#EAE6DD]/85">
              {BRAND.location}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/25 px-4 py-2.5 text-xs tracking-[0.14em] text-[#F7F5F0] transition-colors hover:border-white hover:bg-white hover:text-[#252821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/25 px-4 py-2.5 text-xs tracking-[0.14em] text-[#F7F5F0] transition-colors hover:border-white hover:bg-white hover:text-[#252821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#EAE6DD]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p className="tracking-[0.16em] uppercase">{BRAND.philosophy}</p>
        </div>
      </div>
    </footer>
  );
}
