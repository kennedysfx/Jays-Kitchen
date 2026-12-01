"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const WHATSAPP_NUMBER = "2349061645790";

function BagIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
      />
    </svg>
  );
}

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  // Lock background scroll and allow Escape key to close
  useEffect(() => {
    if (!isDrawerOpen) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const formatNaira = (amount: number) =>
    `₦${amount.toLocaleString("en-NG")}`;

  const buildWhatsAppCheckoutUrl = () => {
    const itemLines = items
      .map((item, idx) => {
        const optionText = item.selectedOption ? ` (${item.selectedOption})` : "";
        return `${idx + 1}. ${item.name}${optionText} × ${item.quantity} — ${formatNaira(
          item.price * item.quantity
        )}`;
      })
      .join("\n");

    const message = [
      "Hello Jay's Kitchen! I'd like to place an order:",
      "",
      itemLines,
      "",
      `*Total (${totalItems} ${totalItems === 1 ? "item" : "items"}): ${formatNaira(subtotal)}*`,
      "",
      "Delivery Location in Nsukka:",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-neutral-950/70 backdrop-blur-xs"
          />

          {/* Unified Slide-Out Drawer: Full Screen on Mobile, 40% Right on Desktop */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Order Bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full md:w-[40%] md:min-w-[400px] bg-[#F7F3EB] text-neutral-950 md:border-l-2 md:border-black flex flex-col font-satoshi shadow-2xl"
          >
            {/* Top Bar with Prominent X Close Button */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-5 border-b-2 border-black bg-[#F7F3EB]">
              <div className="flex items-center gap-3">
                <BagIcon className="w-7 h-7 text-neutral-950 shrink-0" />
                <div>
                  <h2 className="font-clash font-bold text-xl sm:text-2xl uppercase tracking-tight leading-none">
                    Your Bag
                  </h2>
                  <p className="text-xs font-bold text-neutral-600 mt-1">
                    {totalItems} {totalItems === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-neutral-950 text-neutral-950 hover:text-white border-2 border-black shadow-[0_3px_0_0_#000000] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Body: Empty State vs Item List */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12">
                <BagIcon className="w-12 h-12 text-neutral-950 mb-5" />

                <h3 className="font-clash font-bold text-2xl sm:text-3xl text-neutral-950 mb-2">
                  Your bag is empty
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 max-w-xs mb-7 leading-relaxed">
                  Looks like you haven&apos;t added any meals yet. Explore fresh dishes in our menu.
                </p>

                <Link
                  href="/menu"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-8 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
                >
                  <span>Browse Menu</span>
                  <span aria-hidden="true"></span>
                </Link>
              </div>
            ) : (
              <>
                {/* Clear Cart Bar */}
                <div className="flex items-center justify-between px-5 sm:px-7 py-2.5 bg-white/60 border-b border-black/15">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Order Summary
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Cart</span>
                  </button>
                </div>

                {/* Scrollable Items List */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 sm:px-7 py-5 space-y-4">
                  {items.map((item) => {
                    const key = `${item.id}-${item.selectedOption || "default"}`;
                    return (
                     <div
                        key={key}
                        className="flex items-start gap-3.5 p-3.5 bg-white border-2 border-black rounded-[10px] shadow-[0_4px_0_0_#000000] w-full overflow-hidden"
                      >
                        {/* Thumbnail */}
                        {item.image && item.image.trim() !== "" && (
                          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-[8px] overflow-hidden border border-black/20 bg-neutral-100 shrink-0">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover object-center"
                            />
                          </div>
                        )}
                        {/* Item Details & Quantity Controls */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-clash font-bold text-sm sm:text-base text-neutral-950 leading-snug break-words">
                                {item.name}
                              </h3>
                              {item.selectedOption && (
                                <p className="text-xs font-medium text-neutral-600 mt-0.5">
                                  {item.selectedOption}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id, item.selectedOption)}
                              aria-label={`Remove ${item.name}`}
                              className="shrink-0 text-neutral-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 mt-3">
                            {/* Stepper */}
                            <div className="inline-flex items-center border-2 border-black rounded-full bg-[#F7F3EB] overflow-hidden shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity - 1,
                                    item.selectedOption
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1 hover:bg-brand-gold text-neutral-950 transition-colors cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                              </button>
                              <span className="px-2.5 text-xs font-bold text-neutral-950">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity + 1,
                                    item.selectedOption
                                  )
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1 hover:bg-brand-gold text-neutral-950 transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                              </button>
                            </div>

                            {/* Line Total */}
                            <span className="font-clash font-bold text-sm sm:text-base text-neutral-950 shrink-0">
                              {formatNaira(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sticky Footer: Subtotal & Checkout on WhatsApp */}
                <div className="p-5 sm:p-7 border-t-2 border-black bg-white">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-neutral-600">
                      Subtotal
                    </span>
                    <span className="font-clash font-bold text-2xl text-neutral-950">
                      {formatNaira(subtotal)}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mb-4">
                    Delivery fee in Nsukka confirmed on WhatsApp based on location.
                  </p>

                  <a
                    href={buildWhatsAppCheckoutUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-6 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200"
                  >
                    <span>Checkout on WhatsApp</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}