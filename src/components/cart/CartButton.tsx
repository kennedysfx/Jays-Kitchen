"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface CartButtonProps {
  showSolid?: boolean;
  onBeforeOpen?: () => void;
}

export default function CartButton({
  showSolid = false,
  onBeforeOpen,
}: CartButtonProps) {
  const { totalItems, openDrawer } = useCart();
  const controls = useAnimation();
  const prevCountRef = useRef(totalItems);

  // Subtle landing bounce whenever totalItems increases
  useEffect(() => {
    if (totalItems > prevCountRef.current) {
      controls.start({
        scale: [1, 1.28, 0.92, 1.08, 1],
        rotate: [0, -10, 10, -4, 0],
        transition: { duration: 0.45, ease: "easeOut" },
      });
    }
    prevCountRef.current = totalItems;
  }, [totalItems, controls]);

  const handleClick = () => {
    if (onBeforeOpen) onBeforeOpen();
    openDrawer();
  };

  return (
    <motion.button
      type="button"
      animate={controls}
      onClick={handleClick}
      data-cart-bag-target="true"
      aria-label={`Open bag (${totalItems} ${totalItems === 1 ? "item" : "items"})`}
className={`relative inline-flex items-center justify-center p-1.5 transition-colors duration-300 cursor-pointer ${
        showSolid
          ? "text-neutral-950 hover:text-brand-gold"
          : "text-white hover:text-brand-gold"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden="true"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>

      {totalItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-brand-gold text-neutral-950 border-2 border-black font-clash font-bold text-[10px] flex items-center justify-center leading-none">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </motion.button>
  );
}