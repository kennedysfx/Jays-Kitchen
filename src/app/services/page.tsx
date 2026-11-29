"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Topbar from "@/components/sections/Topbar";
import Header from "@/components/sections/Header";

// ONE place to change the WhatsApp number (country code + number, no "+", spaces, or dashes)
const WHATSAPP_NUMBER = "2349061645790";

// Builds a WhatsApp link for any button. Each button passes its own message.
const getWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const jumpCategories = [
  { id: "culinary-services", label: "Culinary Services" },
  { id: "personalized-services", label: "Personalized Services" },
  { id: "delivery-takeaway", label: "Delivery & Takeaway" },
  { id: "advisory-prep", label: "Advisory & Prep" },
  { id: "other-services", label: "Other Services" },
];

const culinarySubtopics = [
  {
    number: "01",
    title: "Catering for Events",
    description:
      "Full-spread Nigerian catering for weddings, birthdays, departmental dinners, and family celebrations across Nsukka. We cook in generous batches and deliver hot, abundant trays right on schedule so your guests leave talking about the food.",
  },
  {
    number: "02",
    title: "Home Cooking",
    description:
      "Rich, comforting meals cooked fresh from scratch just like home—from smoky party jollof and native soups to peppered proteins and hearty sides, prepared with zero shortcuts.",
  },
  {
    number: "03",
    title: "Meal Prep",
    description:
      "Thoughtfully portioned weekly meal boxes and protein packs designed for busy students, lecturers, and professionals who want healthy, flavour-packed meals ready in minutes.",
  },
];

const personalizedSubtopics = [
  {
    number: "01",
    title: "Private Chef Services",
    description:
      "Enjoy an exclusive in-home dining experience tailored to your occasion. We handle ingredient sourcing, live cooking, plating, and kitchen cleanup so you can host effortlessly.",
  },
  {
    number: "02",
    title: "Cooking Classes",
    description:
      "Hands-on culinary sessions covering Nigerian classics, rich sauces, flavour balancing, and practical kitchen skills—ideal whether you are starting from scratch or sharpening your craft.",
  },
  {
    number: "03",
    title: "Menu Planning",
    description:
      "Structured weekly meal schedules or curated event menus planned around your taste, budget, and routine across Nsukka so you never have to guess what is next.",
  },
];

const deliverySubtopics = [
  {
    number: "01",
    title: "Food Delivery",
    description:
      "Hot, freshly cooked meals sealed and dispatched straight from our kitchen to your hostel, office, or doorstep anywhere across Nsukka.",
  },
  {
    number: "02",
    title: "Meal Kit Delivery",
    description:
      "Pre-measured ingredients, house spice blends, and step-by-step prep notes delivered to your door so you can cook restaurant-level Nigerian dishes at home.",
  },
  {
    number: "03",
    title: "Party Packs",
    description:
      "Neatly boxed individual meal platters and small-chops combos packed for birthdays, hangouts, campus events, and easy guest distribution.",
  },
];

const advisoryPrepSubtopics = [
  {
    number: "01",
    title: "Dietary-Specific Meals",
    description:
      "Tailored dishes crafted around specific health and lifestyle needs—including vegan, gluten-free, low-oil, high-protein, and allergy-aware options—without losing bold Nigerian flavour.",
  },
  {
    number: "02",
    title: "Event-Specific Menus",
    description:
      "Custom-curated menus and prep plans designed for weddings, birthdays, celebrations, and gatherings so the food fits your occasion, guest list, and budget.",
  },
  {
    number: "03",
    title: "Prep & Menu Guidance",
    description:
      "Practical pre-event tasting, portion planning, and kitchen prep coordination so everything runs smoothly from planning through serving day.",
  },
];

const otherServicesSubtopics = [
  {
    number: "01",
    title: "Grocery Shopping",
    description:
      "Reliable market runs and ingredient sourcing across Nsukka—picking fresh produce, proteins, and kitchen staples to your exact list and budget so you save time.",
  },
  {
    number: "02",
    title: "Kitchen Consultation",
    description:
      "Practical guidance on kitchen workflow, equipment choices, vendor sourcing, and cost control for home cooks, food startups, and small hospitality setups.",
  },
  {
    number: "03",
    title: "Recipe Development",
    description:
      "Custom recipe creation, testing, and refinement—turning flavour ideas or signature dishes into repeatable, well-balanced recipes for personal or brand use.",
  },
];

const whyChooseUsPoints = [
  {
    title: "Big Flavour",
    description:
      "Rich Nigerian seasoning and fresh ingredients cooked with care. Never bland, never rushed.",
  },
  {
    title: "Built Around You",
    description:
      "Flexible options for solo meals, groups, custom diets, and celebrations across Nsukka.",
  },
  {
    title: "Generous Portions",
    description:
      "Filling plates, hearty packs, and dependable spreads so everyone leaves satisfied.",
  },
  {
    title: "Trusted in Nsukka",
    description:
      "Consistent service, reliable turnaround, and local know-how you can count on every time.",
  },
];

export default function ServicesPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [topbarHeight, setTopbarHeight] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection("culinary-services");
  };

  return (
    <main className="w-full min-h-screen bg-[#F7F3EB] text-neutral-950 font-satoshi relative">
      <Topbar
        isMobileMenuOpen={isMobileMenuOpen}
        isScrolled={isScrolled}
        onHeightChange={setTopbarHeight}
      />
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isScrolled={isScrolled}
        topbarHeight={topbarHeight}
      />

      {/* =========================================
          1. SERVICES HERO SECTION + JUMP BAR
      ========================================= */}
      <section
        id="services-hero"
        className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-neutral-950"
      >
        {/* Full-Bleed Background Image */}
        <Image
          src="/services/service-hero.jpg"
          alt="Jay's Kitchen full range of food services in Nsukka"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform-gpu"
        />

        {/* Dark Atmospheric Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/75 to-neutral-950/90 pointer-events-none"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Eyebrow Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-brand-gold font-satoshi font-bold text-[11px] sm:text-xs uppercase tracking-[0.26em] mb-3 sm:mb-4 transform-gpu"
          >
            BOLD FLAVOUR. BUILT AROUND YOU.
          </motion.p>

          {/* Two-Tone Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
            className="text-white font-clash font-bold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.04] tracking-tight mb-5 sm:mb-6 transform-gpu"
          >
            Everything Food,{" "}
            <span className="text-brand-gold">Tailored Around You</span>
          </motion.h1>

          {/* Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.16 }}
            className="text-neutral-200 font-satoshi text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed mb-8 sm:mb-9 transform-gpu"
          >
            From fast daily meal delivery and personalized chef experiences to full event catering, kitchen consultation, and prep—Jay&apos;s Kitchen covers every food need across Nsukka.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-10 sm:mb-12 transform-gpu"
          >
            <Link
              href="#culinary-services"
              onClick={handleExploreClick}
              className="inline-flex items-center justify-center bg-brand-gold text-neutral-950 hover:bg-white font-satoshi font-bold text-sm sm:text-base px-8 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              Explore
            </Link>

            <Link
              href="/#menu"
              className="inline-flex items-center justify-center bg-neutral-950/60 hover:bg-white text-white hover:text-neutral-950 font-satoshi font-bold text-sm sm:text-base px-8 py-3.5 rounded-full border-2 border-white transition-colors duration-200"
            >
              View Menu
            </Link>
          </motion.div>

          {/* 5-Category Jump Bar Below Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.32 }}
            className="w-full max-w-3xl pt-6 border-t border-white/15 transform-gpu"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {jumpCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToSection(category.id)}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-brand-gold text-white hover:text-neutral-950 border border-white/25 hover:border-black font-satoshi font-bold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  {category.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          2. CULINARY SERVICES SECTION
      ========================================= */}
      <section
        id="culinary-services"
        className="w-full bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN (Mobile Top / Desktop Sticky): Image Dome */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center transform-gpu"
          >
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-none overflow-hidden border-2 border-black bg-neutral-900 shadow-[0_8px_0_0_#000000]">
              <Image
                src="/services/culinary.jpg"
                alt="Jay's Kitchen culinary services — event catering, home cooking, and meal prep"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Section Title, 3 Subtopics & WhatsApp Enquire Button */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-7 flex flex-col items-start transform-gpu"
          >
            {/* Category Badge */}
            <span className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              01 · Core Kitchen
            </span>

            {/* Section Title */}
            <h2 className="font-clash font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-neutral-950 uppercase leading-[1.06] tracking-tight mb-4">
              Culinary Services
            </h2>

            <p className="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-10">
              Whether we are feeding two hundred guests at a celebration or stocking your fridge for a busy week, every pot is cooked fresh with bold Nigerian flavour.
            </p>

            {/* 3 Ordered Subtopics */}
            <div className="w-full divide-y-2 divide-neutral-950/15 border-y-2 border-neutral-950/15 mb-10">
              {culinarySubtopics.map((item) => (
                <div key={item.title} className="py-7 sm:py-8 first:pt-6 last:pb-6">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-brand-gold font-clash font-bold text-xs">
                      {item.number}
                    </span>
                    <h3 className="font-clash font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-neutral-700 text-sm sm:text-base leading-relaxed pl-11">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Pre-Composed WhatsApp Enquire Button */}
            <a
              href={getWhatsAppLink(
                "Hello Jay's Kitchen! I'd like to enquire about your Culinary Services (Event Catering, Home Cooking, or Meal Prep)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-8 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              <span>Enquire Now</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </section>


      {/* =========================================
          3. PERSONALIZED SERVICES SECTION
      ========================================= */}
      <section
        id="personalized-services"
        className="w-full bg-[#F7F3EB] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* TEXT COLUMN (Left on Desktop, Second on Mobile): Section Title, 3 Subtopics & WhatsApp Enquire Button */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start transform-gpu"
          >
            {/* Category Badge */}
            <span className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              02 · 1-on-1 &amp; Custom
            </span>

            {/* Section Title */}
            <h2 className="font-clash font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-neutral-950 uppercase leading-[1.06] tracking-tight mb-4">
              Personalized Services
            </h2>

            <p className="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-10">
              Tailored experiences built around your schedule, table, and goals—from private chef hosting and guided cooking lessons to custom menu planning.
            </p>

            {/* 3 Ordered Subtopics */}
            <div className="w-full divide-y-2 divide-neutral-950/15 border-y-2 border-neutral-950/15 mb-10">
              {personalizedSubtopics.map((item) => (
                <div key={item.title} className="py-7 sm:py-8 first:pt-6 last:pb-6">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-brand-gold font-clash font-bold text-xs">
                      {item.number}
                    </span>
                    <h3 className="font-clash font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-neutral-700 text-sm sm:text-base leading-relaxed pl-11">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Pre-Composed WhatsApp Enquire Button */}
            <a
              href={getWhatsAppLink(
                "Hello Jay's Kitchen! I'd like to enquire about your Personalized Services (Private Chef Services, Cooking Classes, or Menu Planning)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-8 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              <span>Enquire Now</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          {/* IMAGE COLUMN (Right on Desktop, First on Mobile): Sharp Rounded-None Frame */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
            className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28 flex justify-center transform-gpu"
          >
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-none overflow-hidden border-2 border-black bg-neutral-900 shadow-[0_8px_0_0_#000000]">
              <Image
                src="/services/personalized.jpg"
                alt="Jay's Kitchen personalized services — private chef, cooking classes, and menu planning"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>


      {/* =========================================
          4. DELIVERY & TAKEAWAY SECTION
      ========================================= */}
<section
  id="delivery-takeaway"
  className="w-full bg-[radial-gradient(ellipse_at_12%_0%,rgba(227,208,10,0.8)_0%,rgba(227,208,10,0)_35%),linear-gradient(to_right,#ADBD1B_0%,#9BB61F_32%,#70AA28_48%,#4A9C33_64%,#2C913B_80%,#168B43_100%)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"

      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-16 lg:gap-y-10 items-start">
          {/* SECTION TITLE & INTRO (Mobile: 1st | Desktop: Top-Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="order-1 lg:col-span-7 lg:col-start-6 flex flex-col items-start transform-gpu"
          >
            <span className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              03 · Doorstep &amp; Pickup
            </span>

            <h2 className="font-clash font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-neutral-950 uppercase leading-[1.06] tracking-tight mb-4">
              Delivery &amp; Takeaway
            </h2>

            <p className="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              Whether you want hot ready-to-eat bowls, DIY meal kits, or boxed party platters, we get your order across Nsukka fast and fresh.
            </p>
          </motion.div>

          {/* IMAGE COLUMN (Mobile: 2nd | Desktop: Sticky Left, Sharp Rounded-None) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
            className="order-2 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 flex justify-center transform-gpu"
          >
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-none overflow-hidden border-2 border-black bg-neutral-900 shadow-[0_8px_0_0_#000000]">
              <Image
                src="/services/delivery.jpg"
                alt="Jay's Kitchen delivery and takeaway — food delivery, meal kits, and party packs"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>

{/* TRANSPARENT GLASS BOXES + WHATSAPP CTA (Mobile: 3rd | Desktop: Bottom-Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.14 }}
            className="order-3 lg:col-span-7 lg:col-start-6 flex flex-col items-start transform-gpu"
          >
            <div className="w-full flex flex-col gap-4 sm:gap-5 mb-10">
              {deliverySubtopics.map((item) => (
                <div
                  key={item.title}
                  className="w-full rounded-2xl bg-white/45 backdrop-blur-md border-2 border-black/15 hover:border-black/40 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-brand-gold font-clash font-bold text-xs">
                      {item.number}
                    </span>
                    <h3 className="font-clash font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-neutral-700 text-sm sm:text-base leading-relaxed pl-11">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Pre-Composed WhatsApp Enquire Button */}
            <a
              href={getWhatsAppLink(
                "Hello Jay's Kitchen! I'd like to enquire about your Delivery & Takeaway services (Food Delivery, Meal Kit Delivery, or Party Packs)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-8 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              <span>Enquire Now</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </section>

 {/* =========================================
          5. ADVISORY & PREP SECTION
      ========================================= */}
      <section
        id="advisory-prep"
        className="w-full bg-[#ECEEF0] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-16 lg:gap-y-10 items-start">
          {/* SECTION TITLE & INTRO (Mobile: 1st | Desktop: Top-Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 flex flex-col items-start transform-gpu"
          >
            <span className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              04 · Advisory &amp; Prep
            </span>

            <h2 className="font-clash font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-neutral-950 uppercase leading-[1.06] tracking-tight mb-4">
              Advisory &amp; Prep
            </h2>

            <p className="text-neutral-700 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              Custom dietary meals and occasion-specific menus planned and prepped around your exact requirements.
            </p>
          </motion.div>

          {/* IMAGE COLUMN (Mobile: 2nd | Desktop: Sticky Right, Sharp Rounded-None) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
            className="order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 flex justify-center transform-gpu"
          >
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-none overflow-hidden border-2 border-black bg-neutral-900 shadow-[0_8px_0_0_#000000]">
              <Image
                src="/services/advisory.jpg"
                alt="Jay's Kitchen advisory and prep — dietary-specific meals and event-specific menus"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>

          {/* TRANSPARENT GLASS BOXES + WHATSAPP CTA (Mobile: 3rd | Desktop: Bottom-Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.14 }}
            className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col items-start transform-gpu"
          >
            <div className="w-full flex flex-col gap-4 sm:gap-5 mb-10">
              {advisoryPrepSubtopics.map((item) => (
                <div
                  key={item.title}
                  className="w-full rounded-2xl bg-white/45 backdrop-blur-md border-2 border-black/15 hover:border-black/40 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-brand-gold font-clash font-bold text-xs">
                      {item.number}
                    </span>
                    <h3 className="font-clash font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-neutral-700 text-sm sm:text-base leading-relaxed pl-11">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Pre-Composed WhatsApp Enquire Button */}
            <a
              href={getWhatsAppLink(
                "Hello Jay's Kitchen! I'd like to enquire about your Advisory & Prep services (Dietary-Specific Meals or Event-Specific Menus)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-8 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
            >
              <span>Enquire Now</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </section>


      {/* =========================================
          6. OTHER SERVICES SECTION (NO IMAGE DOME)
      ========================================= */}
      <section
        id="other-services"
        className="w-full bg-[radial-gradient(ellipse_at_12%_0%,rgba(227,208,10,0.8)_0%,rgba(227,208,10,0)_35%),linear-gradient(to_right,#ADBD1B_0%,#9BB61F_32%,#70AA28_48%,#4A9C33_64%,#2C913B_80%,#168B43_100%)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-x-clip"
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Centered Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 transform-gpu"
          >
            <span className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              05 · Extra Support
            </span>

            <h2 className="font-clash font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-neutral-950 uppercase leading-[1.06] tracking-tight mb-4">
              Other Services
            </h2>

            <p className="text-neutral-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Practical kitchen support beyond daily cooking—from market grocery runs to hands-on consultation and custom recipe creation.
            </p>
          </motion.div>

          {/* 3-Card Listing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {otherServicesSubtopics.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white border-2 border-black rounded-[10px] p-6 sm:p-8 flex flex-col justify-between transform-gpu"
              >
                <div>
                  <h3 className="font-clash font-bold text-2xl text-neutral-950 tracking-tight mb-3">
                    {item.title}
                  </h3>

                  <p className="text-neutral-700 text-sm sm:text-base leading-relaxed mb-7">
                    {item.description}
                  </p>
                </div>

                <a
                  href={getWhatsAppLink(
                    `Hello Jay's Kitchen! I'd like to enquire about ${item.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm px-6 py-3 rounded-full border-2 border-black transition-colors duration-200 w-fit"
                >
                  <span>Enquire Now</span>
                  <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          7. WHY CHOOSE US SECTION
      ========================================= */}
      <section
        id="why-choose-us"
        className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-neutral-950"
      >
        {/* Background Image Matching Hero */}
        <Image
          src="/services/service-hero.jpg"
          alt="Why choose Jay's Kitchen in Nsukka"
          fill
          sizes="100vw"
          className="object-cover object-center transform-gpu"
        />

        {/* Dark Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-neutral-950/75 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Centered Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 transform-gpu"
          >
            <p className="inline-block bg-brand-gold text-neutral-950 border-2 border-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-[0_3px_0_0_#000000] mb-5">
              WHY JAY&apos;S KITCHEN
            </p>

            <h2 className="font-clash font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-white tracking-tight">
              Why Choose Us
            </h2>
          </motion.div>

          {/* 4 Cards: Stacked on Mobile, 4-Column Row on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {whyChooseUsPoints.map((point, idx) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white text-neutral-950 border-2 border-black rounded-2xl p-6 sm:p-7 shadow-[0_6px_0_0_#000000] flex flex-col justify-start transform-gpu"
              >
                <h3 className="font-clash font-bold text-xl sm:text-2xl text-neutral-950 tracking-tight mb-2.5">
                  {point.title}
                </h3>

                <p className="font-satoshi text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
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
          <Link
            href="#menu"
            className="inline-flex items-center justify-center bg-neutral-950 text-brand-gold hover:bg-neutral-900 font-satoshi font-bold text-sm lg:text-sm px-7 lg:px-8 py-3 lg:py-3 rounded-full border-2 border-black shadow-[4px_4px_0_0_#FFFFFF] hover:shadow-[2px_2px_0_0_#FFFFFF] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
          >
            View Menu
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-white text-neutral-950 hover:bg-neutral-100 font-satoshi font-bold text-sm lg:text-sm px-7 lg:px-8 py-3 lg:py-3 rounded-full border-2 border-black shadow-[4px_4px_0_0_#000000] hover:shadow-[2px_2px_0_0_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
          >
            Our Services
          </Link>
        </motion.div>
      </div>
    </section>
    </main>
  );
}