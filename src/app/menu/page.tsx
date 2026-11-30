"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/sections/Header";

interface CategoryJumpItem {
  id: string;
  label: string;
}

const MENU_CATEGORIES: CategoryJumpItem[] = [
  { id: "best-sellers", label: "Best Sellers" },
  { id: "rice-and-pasta", label: "Rice & Pasta" },
  { id: "soups-and-swallow", label: "Soups & Swallow" },
  { id: "grills-and-sides", label: "Grills & Sides" },
  { id: "extras", label: "Extras" },
  { id: "drinks", label: "Drinks" },
];

export default function MenuPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [topbarHeight, setTopbarHeight] = useState(36);
  const [activeCategory, setActiveCategory] = useState<string>(MENU_CATEGORIES[0].id);

  const topbarRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const updateTopbarHeight = () => {
      if (topbarRef.current) {
        setTopbarHeight(topbarRef.current.offsetHeight);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    updateTopbarHeight();
    handleScroll();

    window.addEventListener("resize", updateTopbarHeight);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", updateTopbarHeight);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const stickyHeaderOffset = isScrolled || isMobileMenuOpen ? 56 : topbarHeight + 56;

  useEffect(() => {
    const onScrollSpy = () => {
      const scrollPosition = window.scrollY + stickyHeaderOffset + 96;
      let currentId = MENU_CATEGORIES[0].id;

      for (const category of MENU_CATEGORIES) {
        const el = document.getElementById(category.id);
        if (el && el.offsetTop <= scrollPosition) {
          currentId = category.id;
        }
      }

      setActiveCategory(currentId);
    };

    onScrollSpy();
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", onScrollSpy);
  }, [stickyHeaderOffset]);

  useEffect(() => {
    const activePill = pillRefs.current[activeCategory];
    if (activePill) {
      activePill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeCategory]);

  const scrollToCategories = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("menu-categories");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleJumpToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const el = document.getElementById(categoryId);
    if (!el) return;

    const barHeight = 68;
    const targetY =
      el.getBoundingClientRect().top + window.scrollY - (stickyHeaderOffset + barHeight);

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-[#F7F3EB] text-neutral-950 selection:bg-brand-gold selection:text-neutral-950">
      {/* Topbar + Header */}
      <div ref={topbarRef} className="fixed top-0 left-0 right-0 z-50">
        {/* Replace with your <Topbar /> component if you have one extracted */}
      </div>

      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isScrolled={isScrolled}
        topbarHeight={topbarHeight}
      />

      {/* MENU HERO SECTION */}
      <section className="relative w-full min-h-[78vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden bg-neutral-950 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <Image
          src="/how-it-works/step-2.webp"
          alt="Jay's Kitchen Signature Dishes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-neutral-800/80 via-neutral-950/65 to-neutral-950/90"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-block font-satoshi font-bold uppercase tracking-[0.22em] text-xs sm:text-sm text-brand-gold mb-4"
          >
            chop belle full
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-clash font-bold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[1.04] mb-6"
          >
            The Jay&apos;s Kitchen<span className="text-brand-gold"> Menu</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="font-satoshi text-base sm:text-lg lg:text-xl text-neutral-200 max-w-2xl mx-auto leading-relaxed mb-9"
          >
            From smoky party Jollof and rich native soups to grilled proteins and
            chilled drinks—cooked fresh to order and delivered hot to your door.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#menu-categories"
              onClick={scrollToCategories}
              className="inline-flex items-center justify-center bg-brand-gold hover:bg-white text-neutral-950 font-satoshi font-bold text-sm sm:text-base px-8 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              Explore Dishes
            </a>

            <a
              href="tel:+2349061645790"
              className="inline-flex items-center justify-center gap-2 bg-neutral-950/60 hover:bg-white text-white hover:text-neutral-950 font-satoshi font-bold text-sm sm:text-base px-8 py-3.5 rounded-full border-2 border-white transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              <span>Call to Order</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* STICKY JUMP-TO-CATEGORY SECTION */}
      <section
        id="menu-categories"
        style={{ top: `${stickyHeaderOffset}px` }}
        className="sticky z-35 w-full bg-[#F7F3EB] border-y-2 border-black px-4 sm:px-6 lg:px-8 transition-[top] duration-300"
      >
        <nav
          aria-label="Jump to menu category"
          className="max-w-7xl mx-auto"
        >
          <div className="flex items-center lg:justify-center lg:flex-wrap gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible py-3.5 sm:py-4 font-satoshi [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    pillRefs.current[category.id] = el;
                  }}
                  type="button"
                  onClick={() => handleJumpToCategory(category.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`shrink-0 rounded-full border-2 border-black px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer active:translate-y-0.5 ${
                    isActive
                      ? "bg-neutral-950 text-brand-gold shadow-[0_3px_0_0_#000000]"
                      : "bg-white text-neutral-950 hover:bg-brand-gold shadow-[0_2px_0_0_#000000]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </nav>
      </section>
    </main>
  );
}