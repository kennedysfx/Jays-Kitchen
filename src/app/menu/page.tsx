"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/sections/Header";
import { useCart } from "@/context/CartContext";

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

interface BestSellerItem {
  id: number;
  image: string;
  alt: string;
  name: string;
  description: string;
  priceSmall: string;
  priceSmallNum: number;
  priceBig: string;
  priceBigNum: number;
}

interface FlyingContainer {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const ContainerIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    {/* Lid */}
    <rect x="3" y="6" width="18" height="3" rx="1" />
    {/* Lid tab */}
    <path d="M10 6V4.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V6" />
    {/* Container body */}
    <path d="M4.5 9.5L5.5 19a2 2 0 0 0 2 1.8h9a2 2 0 0 0 2-1.8l1-9.5" />
  </svg>
);

const BEST_SELLERS: BestSellerItem[] = [
  {
    id: 1,
    image: "/favourite/fav-1.webp",
    alt: "Favourite Dish 1",
    name: "White Rice & Peppered Chicken Stew",
    description: "White rice served with a rich, spicy peppered chicken stew.",
    priceSmall: "₦3,500",
    priceSmallNum: 3500,
    priceBig: "₦4,000",
    priceBigNum: 4000,
  },
  {
    id: 2,
    image: "/kitchen/kitchen-7.webp",
    alt: "Favourite Dish 2",
    name: "White Rice & Chicken Sauce",
    description:
      "Soft white rice paired with a tasty, lightly spiced chicken sauce that hits different.",
    priceSmall: "₦2,700",
    priceSmallNum: 2700,
    priceBig: "₦3,200",
    priceBigNum: 3200,
  },
  {
    id: 3,
    image: "/favourite/fav-3.webp",
    alt: "Favourite Dish 3",
    name: "Edikaikong Soup & Swallow",
    description:
      "Loaded vegetable soup packed with assorted meat and fish, served hot with your choice of swallow.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,500",
    priceBigNum: 3500,
  },
  {
    id: 4,
    image: "/favourite/fav-4.webp",
    alt: "Favourite Dish 4",
    name: "Party Jollof Rice & peppered Chicken",
    description:
      "Party jollof done right, paired with well-peppered, smoky chicken.",
    priceSmall: "₦3,500",
    priceSmallNum: 3500,
    priceBig: "₦4,000",
    priceBigNum: 4000,
  },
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

  const { addItem } = useCart();
  const [flyingItems, setFlyingItems] = useState<FlyingContainer[]>([]);

  const triggerFlyToBag = (sourceEl: HTMLButtonElement) => {
    const startRect = sourceEl.getBoundingClientRect();
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;

    // Locate the visible CartButton bag target in the header/mobile bar
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-cart-bag-target]")
    );
    const visibleTarget =
      targets.find((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }) || targets[0];

    const endRect = visibleTarget?.getBoundingClientRect();
    const endX = endRect ? endRect.left + endRect.width / 2 : window.innerWidth - 40;
    const endY = endRect ? endRect.top + endRect.height / 2 : 32;

    const flightId = Date.now() + Math.random();
    setFlyingItems((prev) => [
      ...prev,
      { id: flightId, startX, startY, endX, endY },
    ]);

    setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== flightId));
    }, 650);
  };

const handleAddBestSeller = (
    e: React.MouseEvent<HTMLButtonElement>,
    dish: BestSellerItem,
    size: "Small" | "Big"
  ) => {
    triggerFlyToBag(e.currentTarget);

    const price = size === "Small" ? dish.priceSmallNum : dish.priceBigNum;
    addItem({
      id: `bs-${dish.id}-${size.toLowerCase()}`,
      name: `${dish.name} (${size})`,
      price,
      image: dish.image,
      category: "Best Sellers",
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
      <section className="relative w-full min-h-[40vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden bg-neutral-950 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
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
            className="flex flex-nowrap items-center justify-center gap-3 sm:gap-4 w-full"
          >
            <a
              href="#menu-categories"
              onClick={scrollToCategories}
              className="inline-flex items-center justify-center whitespace-nowrap bg-brand-gold hover:bg-white text-neutral-950 font-satoshi font-bold text-sm sm:text-base px-5 sm:px-8 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              Explore Dishes
            </a>

            <a
              href="tel:+2349061645790"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-neutral-950/60 hover:bg-white text-white hover:text-neutral-950 font-satoshi font-bold text-sm sm:text-base px-5 sm:px-8 py-3.5 rounded-full border-2 border-white transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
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
        className="sticky z-35 w-full bg-[#F7F3EB] px-4 sm:px-6 lg:px-8 transition-[top] duration-300"
      >
        <nav
          aria-label="Jump to menu category"
          className="max-w-7xl mx-auto"
        >
         <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:gap-3 py-3.5 sm:py-4 font-satoshi">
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
                  className={`rounded-full border-2 border-black px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs lg:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer active:translate-y-0.5 ${
                    isActive
                      ? "bg-neutral-950 text-brand-gold"
                      : "bg-white text-neutral-950 hover:bg-brand-gold"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </nav>
      </section>


{/* BEST SELLERS SECTION */}
      <section
        id="best-sellers"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
        className="w-full bg-[#ECEEF0] py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Reference Style Eyebrow Pill + Heading + Subtitle */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              01 · BEST SELLERS
            </span>

            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              Big Flavors, Proper Portions
            </h2>
          </div>

          {/* 4-Card Glass Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {BEST_SELLERS.map((dish) => (
              <article
                key={dish.id}
                className="bg-white/75 backdrop-blur-md rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  {/* Dish Image */}
                  <div className="relative w-full aspect-[4/3] bg-neutral-200/70 overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Dish Name & Description */}
                  <div className="p-5 pb-4 text-left">
                    <h3 className="font-clash font-bold text-lg sm:text-xl text-neutral-950 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="font-satoshi text-xs sm:text-sm text-neutral-700 mt-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Small & Big Price Buttons (Bordered + Black Shadow) */}
                <div className="px-5 pb-5 pt-2 grid grid-cols-2 gap-3 font-satoshi">
                <button
                    type="button"
                    onClick={(e) => handleAddBestSeller(e, dish, "Small")}
                    className="group flex flex-col items-center justify-center bg-white/85 hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-2 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                  >
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-700 group-hover:text-brand-gold transition-colors">
                      <ContainerIcon />
                      <span>Small</span>
                    </span>
                    <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white mt-0.5 transition-colors">
                      {dish.priceSmall}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleAddBestSeller(e, dish, "Big")}
                    className="flex flex-col items-center justify-center bg-brand-gold hover:bg-white text-neutral-950 hover:text-neutral-950 border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-2 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000] group"
                  >
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-950 group-hover:text-neutral-950">
                      <ContainerIcon />
                      <span>Big</span>
                    </span>
                    <span className="font-clash font-bold text-sm sm:text-base mt-0.5">
                      {dish.priceBig}
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* FLY-TO-BAG ANIMATION LAYER */}
      {flyingItems.map((item) => (
        <motion.div
          key={item.id}
          initial={{
            x: item.startX - 16,
            y: item.startY - 16,
            scale: 1,
            opacity: 1,
          }}
          animate={{
            x: item.endX - 16,
            y: item.endY - 16,
            scale: 0.35,
            opacity: 0.2,
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 z-[100] pointer-events-none w-8 h-8 rounded-full bg-brand-gold text-neutral-950 border-2 border-black flex items-center justify-center"
        >
          <ContainerIcon />
        </motion.div>
      ))}
    </main>
  );
}