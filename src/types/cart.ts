export interface MenuItem {
  id: string;
  name: string;
  price: number; // Stored in Naira (e.g., 3500)
  image: string;
  category: string;
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedOption?: string; // e.g., "Extra Beef", "Spicy", or portion size
}

export interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem, quantity?: number, selectedOption?: string) => void;
  removeItem: (id: string, selectedOption?: string) => void;
  updateQuantity: (id: string, quantity: number, selectedOption?: string) => void;
  clearCart: () => void;
}