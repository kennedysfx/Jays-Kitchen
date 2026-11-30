"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { CartItem, CartContextType, MenuItem } from "@/types/cart";

const CART_STORAGE_KEY = "jays_kitchen_cart_v1";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load saved cart from localStorage on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to read cart from storage:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist cart changes to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save cart to storage:", error);
    }
  }, [items, isHydrated]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addItem = (item: MenuItem, quantity = 1, selectedOption?: string) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.id === item.id && entry.selectedOption === selectedOption
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { ...item, quantity, selectedOption }];
    });
  };

  const removeItem = (id: string, selectedOption?: string) => {
    setItems((prev) =>
      prev.filter(
        (entry) => !(entry.id === id && entry.selectedOption === selectedOption)
      )
    );
  };

  const updateQuantity = (id: string, quantity: number, selectedOption?: string) => {
    if (quantity <= 0) {
      removeItem(id, selectedOption);
      return;
    }

    setItems((prev) =>
      prev.map((entry) =>
        entry.id === id && entry.selectedOption === selectedOption
          ? { ...entry, quantity }
          : entry
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}