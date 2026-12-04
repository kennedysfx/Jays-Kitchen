"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, Download, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/types/cart";

const WHATSAPP_NUMBER = "2349061645790";

interface OrderTicketSnapshot {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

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

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

function generateOrderId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `JK-${randomDigits}`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function traceSerratedPaperPath(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  width: number,
  height: number,
  toothWidth = 14,
  toothHeight = 7
) {
  const right = left + width;
  const bottom = top + height;
  const cols = Math.max(1, Math.floor(width / toothWidth));
  const actualToothW = width / cols;

  ctx.beginPath();

  // Top serrated edge (left -> right)
  ctx.moveTo(left, top + toothHeight);
  for (let i = 0; i < cols; i++) {
    const x0 = left + i * actualToothW;
    const midX = x0 + actualToothW / 2;
    const x1 = x0 + actualToothW;
    ctx.lineTo(midX, top);
    ctx.lineTo(x1, top + toothHeight);
  }

  // Right straight edge (top -> bottom)
  ctx.lineTo(right, bottom - toothHeight);

  // Bottom serrated edge (right -> left)
  for (let i = cols - 1; i >= 0; i--) {
    const x1 = left + (i + 1) * actualToothW;
    const midX = left + i * actualToothW + actualToothW / 2;
    const x0 = left + i * actualToothW;
    ctx.lineTo(midX, bottom);
    ctx.lineTo(x0, bottom - toothHeight);
  }

  // Left straight edge (bottom -> top)
  ctx.lineTo(left, top + toothHeight);
  ctx.closePath();
}

function loadLogoImage(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/logo-black.png?v=2";
  });
}

async function downloadTicketPng(ticket: OrderTicketSnapshot) {
  const logoImg = await loadLogoImage();

  const width = 560;
  const paperLeft = 32;
  const paperWidth = width - paperLeft * 2;
  const innerPad = 32;
  const contentLeft = paperLeft + innerPad;
  const contentRight = paperLeft + paperWidth - innerPad;
  const contentWidth = contentRight - contentLeft;
  const toothHeight = 7;
  const paperTop = 28;
  const scale = 2;

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) return;

  measureCtx.font = "bold 16px sans-serif";
  let itemsHeight = 0;
  for (const item of ticket.items) {
    const label = `${item.quantity}x ${item.name}${
      item.selectedOption ? ` (${item.selectedOption})` : ""
    }`;
    const wrapped = wrapCanvasText(measureCtx, label, contentWidth - 120);
    itemsHeight += Math.max(wrapped.length, 1) * 22 + 12;
  }

  const paperBodyHeight = Math.max(380, 265 + itemsHeight);
  const canvasHeight = paperTop + paperBodyHeight + 28;

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = canvasHeight * scale;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(scale, scale);

  // Subtle neutral backdrop behind the paper slip
  ctx.fillStyle = "#E5E2DC";
  ctx.fillRect(0, 0, width, canvasHeight);

  // Paper drop shadow + white paper body with top & bottom zigzag cut
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.16)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;
  traceSerratedPaperPath(ctx, paperLeft, paperTop, paperWidth, paperBodyHeight, 14, toothHeight);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  // Crisp paper outline
  traceSerratedPaperPath(ctx, paperLeft, paperTop, paperWidth, paperBodyHeight, 14, toothHeight);
  ctx.strokeStyle = "#171717";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Header: Logo beside restaurant name
  let y = paperTop + toothHeight + 28;
  const brandTitle = "JAY'S KITCHEN";
  ctx.font = "bold 24px sans-serif";
  const titleWidth = ctx.measureText(brandTitle).width;
  const logoSize = logoImg ? 32 : 0;
  const gap = logoImg ? 10 : 0;
  const headerBlockWidth = logoSize + gap + titleWidth;
  const headerStartX = paperLeft + (paperWidth - headerBlockWidth) / 2;

  if (logoImg) {
    ctx.drawImage(
      logoImg,
      headerStartX,
      y - logoSize / 2 - 2,
      logoSize,
      logoSize
    );
  }

  ctx.fillStyle = "#111111";
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(brandTitle, headerStartX + logoSize + gap, y - 2);

  y += 26;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#525252";
  ctx.font = "bold 12px sans-serif";
  ctx.fillText("ORDER RECEIPT", paperLeft + paperWidth / 2, y);

  // Order ID & Date/Time
  y += 24;
  ctx.textAlign = "left";
  ctx.fillStyle = "#171717";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(`Order: ${ticket.orderId}`, contentLeft, y);

  ctx.textAlign = "right";
  ctx.fillStyle = "#525252";
  ctx.font = "12px sans-serif";
  ctx.fillText(ticket.createdAt, contentRight, y);

  // Dotted divider
  y += 14;
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#737373";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(contentLeft, y);
  ctx.lineTo(contentRight, y);
  ctx.stroke();
  ctx.restore();

  // Items
  y += 24;
  for (const item of ticket.items) {
    const label = `${item.quantity}x ${item.name}${
      item.selectedOption ? ` (${item.selectedOption})` : ""
    }`;
    const lineAmount = formatNaira(item.price * item.quantity);

    ctx.textAlign = "left";
    ctx.fillStyle = "#171717";
    ctx.font = "bold 15px sans-serif";
    const wrapped = wrapCanvasText(ctx, label, contentWidth - 120);

    wrapped.forEach((line, idx) => {
      ctx.fillText(line, contentLeft, y + idx * 21);
    });

    ctx.textAlign = "right";
    ctx.fillText(lineAmount, contentRight, y);

    y += wrapped.length * 21 + 12;
  }

  // Dotted divider before total
  y += 2;
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#737373";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(contentLeft, y);
  ctx.lineTo(contentRight, y);
  ctx.stroke();
  ctx.restore();

  // Total
  y += 28;
  ctx.textAlign = "left";
  ctx.fillStyle = "#171717";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("TOTAL", contentLeft, y);

  ctx.textAlign = "right";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText(formatNaira(ticket.subtotal), contentRight, y);

  // Dotted divider before footer notes
  y += 18;
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#A3A3A3";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(contentLeft, y);
  ctx.lineTo(contentRight, y);
  ctx.stroke();
  ctx.restore();

  // Attachment note + Thank you message
  y += 22;
  ctx.textAlign = "center";
  ctx.fillStyle = "#525252";
  ctx.font = "12px sans-serif";
  ctx.fillText(
    "Attach this image when sending your order on WhatsApp.",
    paperLeft + paperWidth / 2,
    y
  );

  y += 20;
  ctx.fillStyle = "#171717";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Thank you for your patronage!", paperLeft + paperWidth / 2, y);

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.download = `jays-kitchen-${ticket.orderId.toLowerCase()}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const serratedEdgeStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(135deg, transparent 50%, #ffffff 50%), linear-gradient(225deg, transparent 50%, #ffffff 50%)",
  backgroundPosition: "0 0, 0 0",
  backgroundSize: "14px 8px",
  backgroundRepeat: "repeat-x",
};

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

  const [ticketSnapshot, setTicketSnapshot] = useState<OrderTicketSnapshot | null>(
    null
  );
  const [hasDownloadedTicket, setHasDownloadedTicket] = useState(false);

  // Lock background scroll and allow Escape key to close (ticket modal closes first if open)
  useEffect(() => {
    if (!isDrawerOpen && !ticketSnapshot) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (ticketSnapshot) {
          setTicketSnapshot(null);
        } else {
          closeDrawer();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer, ticketSnapshot]);

  const handleOpenTicketModal = () => {
    if (items.length === 0) return;

    const now = new Date();
    const formattedTime = now.toLocaleString("en-NG", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    setTicketSnapshot({
      orderId: generateOrderId(),
      createdAt: formattedTime,
      items: items.map((item) => ({ ...item })),
      totalItems,
      subtotal,
    });
    setHasDownloadedTicket(false);
  };

  const handleDownloadTicket = async () => {
    if (!ticketSnapshot) return;
    await downloadTicketPng(ticketSnapshot);
    setHasDownloadedTicket(true);
  };

  const buildWhatsAppCheckoutUrl = (ticket: OrderTicketSnapshot) => {
    const message = [
      `Hello Jay's Kitchen! I've downloaded my Order Ticket (${ticket.orderId}).`,
      "",
      `Order ID: *${ticket.orderId}*`,
      `Items: ${ticket.totalItems} ${ticket.totalItems === 1 ? "item" : "items"}`,
      `Subtotal: *${formatNaira(ticket.subtotal)}*`,
      "",
      "I am attaching my order ticket image now.",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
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

                    <button
                      type="button"
                      onClick={handleOpenTicketModal}
                      className="w-full inline-flex items-center justify-center bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-white font-satoshi font-bold text-sm sm:text-base px-6 py-4 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors duration-200 cursor-pointer"
                    >
                      <span>Checkout on WhatsApp</span>
                    </button>
                  </div>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ORDER TICKET POP-UP MODAL */}
      <AnimatePresence>
        {ticketSnapshot && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-neutral-950/75 backdrop-blur-xs font-satoshi"
            onClick={() => setTicketSnapshot(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-ticket-title"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#F7F3EB] text-neutral-950 border-2 border-black shadow-[0_6px_0_0_#000000] rounded-xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-4 bg-brand-gold border-b-2 border-black">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-950">
                    Order Ticket · {ticketSnapshot.orderId}
                  </p>
                  <h3
                    id="order-ticket-title"
                    className="font-clash font-bold text-xl text-neutral-950 leading-tight mt-0.5"
                  >
                    Download Your Receipt
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setTicketSnapshot(null)}
                  aria-label="Close order ticket"
                  className="w-9 h-9 rounded-full bg-white hover:bg-neutral-950 text-neutral-950 hover:text-white border-2 border-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Ticket Preview Slip + Gated Actions */}
              <div className="p-5 overflow-y-auto space-y-4">
                <div className="bg-[#E5E2DC] p-3 rounded-lg">
                  {/* Top Zigzag Cut */}
                  <div
                    aria-hidden="true"
                    style={serratedEdgeStyle}
                    className="w-full h-2"
                  />

                  {/* Paper Body */}
                  <div className="bg-white px-4 py-3 text-neutral-950 shadow-sm">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <div className="relative w-6 h-6 shrink-0">
                        <Image
                          src="/logo-black.png"
                          alt="Jay's Kitchen Logo"
                          fill
                          sizes="24px"
                          className="object-contain"
                        />
                      </div>
                      <span className="font-clash font-bold text-base uppercase tracking-tight">
                        JAY&apos;S KITCHEN
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-neutral-600 border-b border-dashed border-neutral-400 pb-2 mt-2">
                      <span>{ticketSnapshot.orderId}</span>
                      <span>{ticketSnapshot.createdAt}</span>
                    </div>

                    <div className="space-y-2 py-3">
                      {ticketSnapshot.items.map((item) => {
                        const rowKey = `${item.id}-${item.selectedOption || "default"}`;
                        return (
                          <div
                            key={rowKey}
                            className="flex items-start justify-between gap-3 text-xs sm:text-sm"
                          >
                            <span className="font-bold text-neutral-950 leading-snug">
                              {item.quantity}× {item.name}
                              {item.selectedOption ? ` (${item.selectedOption})` : ""}
                            </span>
                            <span className="font-clash font-bold text-neutral-950 shrink-0">
                              {formatNaira(item.price * item.quantity)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-dashed border-neutral-400">
                      <span className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                        Total ({ticketSnapshot.totalItems}{" "}
                        {ticketSnapshot.totalItems === 1 ? "item" : "items"})
                      </span>
                      <span className="font-clash font-bold text-lg text-neutral-950">
                        {formatNaira(ticketSnapshot.subtotal)}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-dashed border-neutral-300 text-center space-y-1">
                      <p className="text-[11px] text-neutral-500">
                        Attach this image when sending your order on WhatsApp.
                      </p>
                      <p className="text-xs font-bold text-neutral-950">
                        Thank you!
                      </p>
                    </div>
                  </div>

                  {/* Bottom Zigzag Cut */}
                  <div
                    aria-hidden="true"
                    style={serratedEdgeStyle}
                    className="w-full h-2 rotate-180"
                  />
                </div>

                {/* Gated Action Buttons */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleDownloadTicket}
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-neutral-950 text-neutral-950 hover:text-brand-gold font-satoshi font-bold text-sm px-5 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors cursor-pointer"
                  >
                    {hasDownloadedTicket ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Ticket Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 stroke-[2.5]" />
                        <span>Download Order Ticket (PNG)</span>
                      </>
                    )}
                  </button>

                  {hasDownloadedTicket ? (
                    <a
                      href={buildWhatsAppCheckoutUrl(ticketSnapshot)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-neutral-950 hover:bg-neutral-800 text-white font-satoshi font-bold text-sm px-5 py-3.5 rounded-full border-2 border-black shadow-[0_4px_0_0_#000000] transition-colors"
                    >
                      <span>Continue to WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="w-full inline-flex items-center justify-center bg-neutral-200 text-neutral-500 font-satoshi font-bold text-sm px-5 py-3.5 rounded-full border-2 border-black/30 opacity-60 cursor-not-allowed"
                    >
                      <span>Continue to WhatsApp </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}