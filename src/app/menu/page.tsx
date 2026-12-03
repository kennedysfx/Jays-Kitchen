"use client";


import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/sections/Header";
import { useCart } from "@/context/CartContext";
import { Link } from "lucide-react";


interface CategoryJumpItem {
  id: string;
  label: string;
}


const MENU_CATEGORIES: CategoryJumpItem[] = [
  { id: "best-sellers", label: "Best Sellers" },
  { id: "rice-and-pasta", label: "Rice & Pasta" },
  { id: "soups-and-swallow", label: "Soups & Swallow" },
  { id: "grills", label: "Grills" },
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




interface RicePastaItem {
  id: number;
  name: string;
  description: string;
  priceSmall: string;
  priceSmallNum: number;
  priceBig: string;
  priceBigNum: number;
  image: string;
}


const RICE_AND_PASTA_ITEMS: RicePastaItem[] = [
  {
    id: 101,
    name: "Party Jollof Rice and Peppered Chicken",
    description: "Classic party jollof served with well-seasoned peppered chicken.",
    priceSmall: "₦3,000",
    priceSmallNum: 3000,
    priceBig: "₦3,500",
    priceBigNum: 3500,
    image: "/favourite/fav-4.webp",
  },
  {
    id: 102,
    name: "Fried Rice and Chicken",
    description: "Savory fried rice paired with tender chicken.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,300",
    priceBigNum: 3300,
    image: "/kitchen/kitchen-7.webp",
  },
  {
    id: 103,
    name: "White Rice and Chicken Sauce",
    description: "Steamed white rice served with rich chicken sauce.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,300",
    priceBigNum: 3300,
    image: "/favourite/fav-1.webp",
  },
  {
    id: 104,
    name: "White Rice and Peppered Chicken Stew",
    description: "White rice served with spicy peppered chicken stew.",
    priceSmall: "₦3,500",
    priceSmallNum: 3500,
    priceBig: "₦4,000",
    priceBigNum: 4000,
    image: "/favourite/fav-1.webp",
  },
  {
    id: 105,
    name: "White Rice and Chicken Pepper Soup",
    description: "Steamed white rice paired with warm, spiced chicken pepper soup.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,500",
    priceBigNum: 3500,
    image: "/favourite/fav-1.webp",
  },
  {
    id: 106,
    name: "White Spaghetti and Peppered Chicken Stew",
    description: "Boiled white spaghetti served with rich peppered chicken stew.",
    priceSmall: "₦3,700",
    priceSmallNum: 3700,
    priceBig: "₦4,200",
    priceBigNum: 4200,
    image: "/kitchen/kitchen-7.webp",
  },
  {
    id: 107,
    name: "Garnished Jollof Spaghetti and Chicken",
    description: "Seasoned jollof spaghetti finished with garnish and chicken.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,300",
    priceBigNum: 3300,
    image: "/favourite/fav-4.webp",
  },
];




interface SoupSwallowItem {
  id: number;
  name: string;
  description: string;
  priceSmall: string;
  priceSmallNum: number;
  priceBig: string;
  priceBigNum: number;
}


const SOUPS_AND_SWALLOW_ITEMS: SoupSwallowItem[] = [
  {
    id: 201,
    name: "Edikaikong Soup with Swallow",
    description: "Rich fluted pumpkin and waterleaf soup simmered with assorted meats and paired with swallow.",
    priceSmall: "₦2,800",
    priceSmallNum: 2800,
    priceBig: "₦3,500",
    priceBigNum: 3500,
  },
  {
    id: 202,
    name: "Vegetable/Okro with Swallow",
    description: "Freshly chopped okro and leafy greens cooked savory and served with swallow.",
    priceSmall: "₦2,500",
    priceSmallNum: 2500,
    priceBig: "₦3,200",
    priceBigNum: 3200,
  },
  {
    id: 203,
    name: "Egusi/Ugu with Swallow",
    description: "Hearty melon seed soup blended with fresh ugu leaves and served with swallow.",
    priceSmall: "₦2,300",
    priceSmallNum: 2300,
    priceBig: "₦3,000",
    priceBigNum: 3000,
  },
  {
    id: 204,
    name: "Egusi/Okazi with Swallow",
    description: "Rich egusi soup simmered with sliced okazi leaves and paired with swallow.",
    priceSmall: "₦2,600",
    priceSmallNum: 2600,
    priceBig: "₦3,300",
    priceBigNum: 3300,
  },
  {
    id: 205,
    name: "Egusi/Onugbu with Swallow",
    description: "Traditional melon seed and washed bitterleaf soup served hot with swallow.",
    priceSmall: "₦2,400",
    priceSmallNum: 2400,
    priceBig: "₦3,100",
    priceBigNum: 3100,
  },
];




interface GrillItem {
  id: number;
  name: string;
  description: string;
  priceSmall: string;
  priceSmallNum: number;
  priceBig: string;
  priceBigNum: number;
}


const GRILLS_ITEMS: GrillItem[] = [
  {
    id: 301,
    name: "Peppered Chicken",
    description: "Well-seasoned chicken tossed in a rich, spicy pepper sauce.",
    priceSmall: "₦2,700",
    priceSmallNum: 2700,
    priceBig: "₦3,200",
    priceBigNum: 3200,
  },
  {
    id: 302,
    name: "Fried Chicken and Chips",
    description: "Crispy golden fried chicken served hot with potato chips.",
    priceSmall: "₦3,000",
    priceSmallNum: 3000,
    priceBig: "₦3,700",
    priceBigNum: 3700,
  },
  {
    id: 303,
    name: "Fried Beef and Chips",
    description: "Savory fried beef paired with crisp potato chips.",
    priceSmall: "₦2,700",
    priceSmallNum: 2700,
    priceBig: "₦3,200",
    priceBigNum: 3200,
  },
  {
    id: 304,
    name: "Chicken Pepper Soup",
    description: "Hot, aromatic chicken broth spiced with traditional pepper soup blend.",
    priceSmall: "₦2,500",
    priceSmallNum: 2500,
    priceBig: "₦3,000",
    priceBigNum: 3000,
  },
];




interface SideItem {
  id: number;
  name: string;
  description: string;
  price: string;
  priceNum: number;
}


const SIDES_ITEMS: SideItem[] = [
  {
    id: 401,
    name: "Swallow",
    description: "Warm, soft swallow portion ready to pair with your soup.",
    price: "₦400",
    priceNum: 400,
  },
  {
    id: 402,
    name: "Beef/Kpomo",
    description: "Savory extra portion of beef and kpomo.",
    price: "₦700",
    priceNum: 700,
  },
  {
    id: 403,
    name: "Portion",
    description: "Extra serving portion to complete your meal.",
    price: "₦800",
    priceNum: 800,
  },
  {
    id: 404,
    name: "Chicken",
    description: "Additional seasoned chicken serving.",
    price: "₦1,000",
    priceNum: 1000,
  },
];


interface DrinkItem {
  id: number;
  name: string;
  description: string;
  price: string;
  priceNum: number;
}


const DRINKS_ITEMS: DrinkItem[] = [
  {
    id: 501,
    name: "Bottled Water",
    description: "Chilled bottled drinking water to pair with any meal.",
    price: "₦300",
    priceNum: 300,
  },
  {
    id: 502,
    name: "Soft Drink (Coke, Fanta, Sprite)",
    description: "Refreshing canned or bottled soft drink served chilled.",
    price: "₦500",
    priceNum: 500,
  },
  {
    id: 503,
    name: "Chapman",
    description: "Classic chilled Chapman mixed with citrus, bitters, and grenadine.",
    price: "₦1,500",
    priceNum: 1500,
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


  const { addItem, openDrawer } = useCart();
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


const handleAddRicePasta = (
    e: React.MouseEvent<HTMLButtonElement>,
    dish: RicePastaItem,
    size: "Small" | "Big"
  ) => {
    triggerFlyToBag(e.currentTarget);


    const price = size === "Small" ? dish.priceSmallNum : dish.priceBigNum;
    addItem({
      id: `rp-${dish.id}-${size.toLowerCase()}`,
      name: `${dish.name} (${size})`,
      price,
      image: "",
      category: "Rice & Pasta",
    });
  };


  const handleAddSoupSwallow = (
    e: React.MouseEvent<HTMLButtonElement>,
    dish: SoupSwallowItem,
    size: "Small" | "Big"
  ) => {
    triggerFlyToBag(e.currentTarget);


    const price = size === "Small" ? dish.priceSmallNum : dish.priceBigNum;
    addItem({
      id: `ss-${dish.id}-${size.toLowerCase()}`,
      name: `${dish.name} (${size})`,
      price,
      image: "",
      category: "Soups & Swallow",
    });
  };




  const handleAddGrill = (
    e: React.MouseEvent<HTMLButtonElement>,
    dish: GrillItem,
    size: "Small" | "Big"
  ) => {
    triggerFlyToBag(e.currentTarget);


    const price = size === "Small" ? dish.priceSmallNum : dish.priceBigNum;
    addItem({
      id: `gr-${dish.id}-${size.toLowerCase()}`,
      name: `${dish.name} (${size})`,
      price,
      image: "",
      category: "Grills",
    });
  };




  const handleAddSide = (
    e: React.MouseEvent<HTMLButtonElement>,
    item: SideItem
  ) => {
    triggerFlyToBag(e.currentTarget);


    addItem({
      id: `sd-${item.id}`,
      name: item.name,
      price: item.priceNum,
      image: "",
      category: "Extras",
    });
  };


  const handleAddDrink = (
    e: React.MouseEvent<HTMLButtonElement>,
    drink: DrinkItem
  ) => {
    triggerFlyToBag(e.currentTarget);


    addItem({
      id: `dr-${drink.id}`,
      name: drink.name,
      price: drink.priceNum,
      image: "",
      category: "Drinks",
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




{/* RICE & PASTA SECTION */}
      <section
        id="rice-and-pasta"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
        className="w-full bg-[radial-gradient(ellipse_at_12%_0%,rgba(227,208,10,0.8)_0%,rgba(227,208,10,0)_35%),linear-gradient(to_right,#ADBD1B_0%,#9BB61F_32%,#70AA28_48%,#4A9C33_64%,#2C913B_80%,#168B43_100%)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header (Left-Aligned) */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              02 · RICE &amp; PASTA
            </span>


            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              RICE &amp; PASTA
            </h2>


          </div>


          {/* Sticky Left Image + Scrollable Right Item List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Sticky Image Container */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="lg:col-span-5 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/riceandpasta.jpg"
                  alt="Jay's Kitchen Rice and Pasta Selection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>


            {/* Right Column: Vertical List of Rice & Pasta Items */}
            <div className="lg:col-span-7 divide-y divide-black/15">
              {RICE_AND_PASTA_ITEMS.map((dish) => (
                <article
                  key={dish.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col justify-between gap-4 text-left"
                >
                  <div>
                    <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="font-satoshi text-sm sm:text-base text-neutral-600 mt-1.5 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>


{/* Small & Big Side-by-Side Price Buttons (Preserved Colors + Horizontal Layout) */}
                  <div className="grid grid-cols-2 gap-3 font-satoshi">
                    <button
                      type="button"
                      onClick={(e) => handleAddRicePasta(e, dish, "Small")}
                      className="group flex items-center justify-between bg-white/85 hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 group-hover:text-brand-gold transition-colors">
                        <ContainerIcon />
                        <span>Small</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white transition-colors">
                        {dish.priceSmall}
                      </span>
                    </button>


                    <button
                      type="button"
                      onClick={(e) => handleAddRicePasta(e, dish, "Big")}
                      className="group flex items-center justify-between bg-brand-gold hover:bg-white text-neutral-950 hover:text-neutral-950 border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        <ContainerIcon />
                        <span>Big</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        {dish.priceBig}
                      </span>
                    </button>
                  </div>
            </article>
              ))}
            </div>
          </div>
        </div>
      </section>




      {/* SOUPS & SWALLOW SECTION */}
      <section
        id="soups-and-swallow"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
        className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-black/10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header (Left-Aligned) */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              03 · SOUPS &amp; SWALLOW
            </span>


            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              Native Pots
            </h2>
          </div>


          {/* Left Item List (~62%) + Sticky Right Image (~38%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column on Desktop: Vertical List of Soups & Swallow Items */}
            <div className="order-2 lg:order-1 lg:col-span-7 divide-y divide-black/15">
              {SOUPS_AND_SWALLOW_ITEMS.map((dish) => (
                <article
                  key={dish.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col justify-between gap-4 text-left"
                >
                  <div>
                    <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="font-satoshi text-sm sm:text-base text-neutral-600 mt-1.5 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>


                  {/* Small & Big Side-by-Side Price Buttons */}
                  <div className="grid grid-cols-2 gap-3 font-satoshi">
                    <button
                      type="button"
                      onClick={(e) => handleAddSoupSwallow(e, dish, "Small")}
                      className="group flex items-center justify-between bg-white/85 hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 group-hover:text-brand-gold transition-colors">
                        <ContainerIcon />
                        <span>Small</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white transition-colors">
                        {dish.priceSmall}
                      </span>
                    </button>


                    <button
                      type="button"
                      onClick={(e) => handleAddSoupSwallow(e, dish, "Big")}
                      className="group flex items-center justify-between bg-brand-gold hover:bg-white text-neutral-950 hover:text-neutral-950 border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        <ContainerIcon />
                        <span>Big</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        {dish.priceBig}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>


            {/* Right Column on Desktop: Sticky Image Container */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="order-1 lg:order-2 lg:col-span-5 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/soups.jpg"
                  alt="Jay's Kitchen Soups and Swallow Selection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* GRILLS SECTION */}
      <section
        id="grills"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
       className="w-full bg-[radial-gradient(ellipse_at_12%_0%,rgba(227,208,10,0.8)_0%,rgba(227,208,10,0)_35%),linear-gradient(to_right,#ADBD1B_0%,#9BB61F_32%,#70AA28_48%,#4A9C33_64%,#2C913B_80%,#168B43_100%)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header (Left-Aligned) */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              04 · GRILLS
            </span>


            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              Hot &amp; Crispy
            </h2>


          </div>


          {/* Sticky Left Image + Scrollable Right Item List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Sticky Image Container */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="lg:col-span-5 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/Grills.jpg"
                  alt="Jay's Kitchen Grills Selection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>


            {/* Right Column: Vertical List of Grills Items */}
            <div className="lg:col-span-7 divide-y divide-black/15">
              {GRILLS_ITEMS.map((dish) => (
                <article
                  key={dish.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col justify-between gap-4 text-left"
                >
                  <div>
                    <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="font-satoshi text-sm sm:text-base text-neutral-600 mt-1.5 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>


                  {/* Small & Big Side-by-Side Price Buttons */}
                  <div className="grid grid-cols-2 gap-3 font-satoshi">
                    <button
                      type="button"
                      onClick={(e) => handleAddGrill(e, dish, "Small")}
                      className="group flex items-center justify-between bg-white/85 hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 group-hover:text-brand-gold transition-colors">
                        <ContainerIcon />
                        <span>Small</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white transition-colors">
                        {dish.priceSmall}
                      </span>
                    </button>


                    <button
                      type="button"
                      onClick={(e) => handleAddGrill(e, dish, "Big")}
                      className="group flex items-center justify-between bg-brand-gold hover:bg-white text-neutral-950 hover:text-neutral-950 border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-3 sm:px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        <ContainerIcon />
                        <span>Big</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-neutral-950 transition-colors">
                        {dish.priceBig}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>




      {/* SIDES SECTION */}
      <section
        id="extras"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
        className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-black/10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header (Left-Aligned) */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              05 · SIDES &amp; EXTRAS
            </span>


            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              Don&apos;t Forget the Sides
            </h2>


          </div>


          {/* Mobile: Image 1 -> Items -> Image 2 | Desktop: Left Image -> Center Items -> Right Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
            {/* First Image Container (Left on Desktop) */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="order-1 lg:col-span-3 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/beefside.jpg"
                  alt="Jay's Kitchen Sides and Swallow Add-Ons"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
            </div>


            {/* Center Column: Vertical List of Sides Items */}
            <div className="order-2 lg:col-span-6 divide-y divide-black/15">
              {SIDES_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col justify-between gap-4 text-left"
                >
                  <div>
                    <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 leading-snug">
                      {item.name}
                    </h3>
                    <p className="font-satoshi text-sm sm:text-base text-neutral-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>


                  {/* Single Price Button (Bordered + Black Shadow) */}
                  <div className="pt-1 font-satoshi">
                    <button
                      type="button"
                      onClick={(e) => handleAddSide(e, item)}
                      className="group w-full sm:w-auto sm:min-w-[220px] flex items-center justify-between gap-4 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-brand-gold transition-colors">
                        <ContainerIcon />
                        <span>Add Item</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white transition-colors">
                        {item.price}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>


            {/* Second Image Container (Bottom on Mobile, Right on Desktop) */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="order-3 lg:col-span-3 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/chicken.jpg"
                  alt="Jay's Kitchen Extra Portions and Proteins"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* DRINKS SECTION */}
      <section
        id="drinks"
        style={{ scrollMarginTop: `${stickyHeaderOffset + 64}px` }}
        className="w-full bg-[radial-gradient(ellipse_at_12%_0%,rgba(227,208,10,0.8)_0%,rgba(227,208,10,0)_35%),linear-gradient(to_right,#ADBD1B_0%,#9BB61F_32%,#70AA28_48%,#4A9C33_64%,#2C913B_80%,#168B43_100%)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header (Left-Aligned) */}
          <div className="text-left mb-10 sm:mb-14">
            <span className="inline-block bg-brand-gold text-neutral-950 font-satoshi font-bold text-xs sm:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border-2 border-black shadow-[0_3px_0_0_#000000]">
              06 · DRINKS
            </span>


            <h2 className="mt-4 font-clash font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-neutral-950">
              Wash it down properly
            </h2>


          </div>


          {/* Sticky Left Image + Scrollable Right Item List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Sticky Image Container */}
            <div
              style={{ top: `${stickyHeaderOffset + 76}px` }}
              className="lg:col-span-5 lg:sticky transition-[top] duration-300"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black bg-[#F7F3EB]">
                <Image
                  src="/mainmenu/drink.jpg"
                  alt="Jay's Kitchen Chilled Drinks Selection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>


            {/* Right Column: Vertical List of Drinks Items */}
            <div className="lg:col-span-7 divide-y divide-black/15">
              {DRINKS_ITEMS.map((drink) => (
                <article
                  key={drink.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col justify-between gap-4 text-left"
                >
                  <div>
                    <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 leading-snug">
                      {drink.name}
                    </h3>
                    <p className="font-satoshi text-sm sm:text-base text-neutral-600 mt-1.5 leading-relaxed">
                      {drink.description}
                    </p>
                  </div>


                  {/* Single Price Button (Bordered + Black Shadow) */}
                  <div className="pt-1 font-satoshi">
                    <button
                      type="button"
                      onClick={(e) => handleAddDrink(e, drink)}
                      className="group w-full sm:w-auto sm:min-w-[220px] flex items-center justify-between gap-4 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold border-2 border-black shadow-[0_4px_0_0_#000000] rounded-lg py-2.5 px-4 transition-all duration-150 cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_0_#000000]"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-brand-gold transition-colors">
                        <ContainerIcon />
                        <span>Add Drink</span>
                      </span>
                      <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 group-hover:text-white transition-colors">
                        {drink.price}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>


             <section
            id="hungry"
            className="relative w-full bg-brand-gold py-10 sm:py-12 lg:py-25 px-4 sm:px-6 lg:px-8 font-satoshi overflow-hidden -mt-px border-none"
          >
            {/* Subtle Tactile Grain Texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-multiply"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
     
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
              {/* Main Headline with Left Black Dot & Right White Dot */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
                className="inline-flex items-center justify-center gap-3 sm:gap-4 lg:gap-5 text-neutral-950 font-clash font-bold text-4xl sm:text-5xl lg:text-5xl leading-[1.05] tracking-tight mb-3 lg:mb-2 transform-gpu"
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neutral-950 shrink-0"
                />
                <span>Hungry yet?</span>
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white shrink-0"
                />
              </motion.h2>
     
              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
                className="text-neutral-950/90 font-satoshi text-sm sm:text-base lg:text-base max-w-xl leading-relaxed mb-5 lg:mb-5 transform-gpu"
              >
                Browse what&apos;s fresh on the menu, explore our catering and culinary services, and get hot meals across Nsukka.
              </motion.p>
     
              {/* Action Buttons: View Menu & Our Services */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: "easeOut", delay: 0.2 }}
                className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 transform-gpu"
              >
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center justify-center bg-neutral-950 text-brand-gold hover:bg-neutral-900 font-satoshi font-bold text-sm lg:text-sm px-7 lg:px-8 py-3 lg:py-3 rounded-full border-2 border-black shadow-[4px_4px_0_0_#FFFFFF] hover:shadow-[2px_2px_0_0_#FFFFFF] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 cursor-pointer"
                >
                  Order now!
                </button>
     
              </motion.div>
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
