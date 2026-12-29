"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND, NAV_ITEMS } from "@/data/studio";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#F7F5F0]/96 border-b border-[#252821]/10 py-4 text-[#252821]"
            : "bg-gradient-to-b from-[#252821]/55 via-[#252821]/20 to-transparent py-6 text-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
          {/* Left: Logo + Wordmark + Descriptor */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A8465]"
          >
            <Image
              src="/logo.png"
              alt="INTERIORVALA logo"
              width={40}
              height={40}
              className="h-9 w-9 border border-[#9A8465]/40 object-cover sm:h-10 sm:w-10"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.22em] font-medium sm:text-2xl">
                {BRAND.name}
              </span>
              <span
                className={`text-[9px] tracking-[0.28em] uppercase transition-colors duration-300 ${
                  isScrolled ? "text-[#77766E]" : "text-white/75"
                }`}
              >
                {BRAND.descriptor}
              </span>
            </div>
          </a>

          {/* Center / Right Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A8465] ${
                    isScrolled
                      ? isActive
                        ? "text-[#252821]"
                        : "text-[#77766E] hover:text-[#252821]"
                      : isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      className={`absolute inset-x-0 -bottom-0.5 h-px ${
                        isScrolled ? "bg-[#9A8465]" : "bg-white"
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Let's Talk CTA + Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465] ${
                isScrolled
                  ? "border-[#252821]/25 text-[#252821] hover:border-[#252821] hover:bg-[#252821] hover:text-[#F7F5F0]"
                  : "border-white/45 text-white hover:border-white hover:bg-white hover:text-[#252821]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465] ${
                isScrolled
                  ? "border-[#252821]/20 text-[#252821]"
                  : "border-white/35 text-white"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#252821]/45 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          >
            <motion.aside
              initial={
                prefersReducedMotion ? { x: 0 } : { x: "100%" }
              }
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: "100%" } : { x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#F7F5F0] p-8 text-[#252821]"
            >
              <div className="flex items-center justify-between border-b border-[#252821]/10 pb-6">
                <div className="flex flex-col">
                  <span className="font-serif text-xl tracking-[0.22em] font-medium">
                    {BRAND.name}
                  </span>
                  <span className="text-[9px] tracking-[0.26em] uppercase text-[#77766E]">
                    {BRAND.descriptor}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#252821]/15 text-[#252821] hover:bg-[#EAE6DD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8465]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="my-auto flex flex-col gap-6 py-8">
                {NAV_ITEMS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="group flex items-baseline justify-between border-b border-[#252821]/10 pb-4 font-serif text-3xl text-[#252821] transition-colors hover:text-[#9A8465]"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-[#77766E]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="space-y-4 border-t border-[#252821]/10 pt-6">
                <p className="text-xs tracking-[0.16em] uppercase text-[#77766E]">
                  {BRAND.shortLocation}
                </p>
                <a
                  href="#contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 bg-[#354238] px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F5F0] transition-colors hover:bg-[#252821]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
