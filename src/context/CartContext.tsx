import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  orderNote: string;
  setOrderNote: (note: string) => void;
  isBagOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  totalItems: number;
  subtotal: number;
  freeShippingThreshold: number;
  openBag: () => void;
  closeBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openAccount: () => void;
  closeAccount: () => void;
  addToCart: (product: Product, size?: string, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, size: string, color?: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  savedIds: string[];
  toggleSaved: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'noire_bag_v1';
const SAVED_STORAGE_KEY = 'noire_saved_v1';
const NOTE_STORAGE_KEY = 'noire_note_v1';
const FREE_SHIPPING_THRESHOLD = 150;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orderNote, setOrderNote] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_STORAGE_KEY, orderNote);
    } catch {
      // Ignore storage quota errors
    }
  }, [orderNote]);

  const openBag = useCallback(() => {
    setIsSearchOpen(false);
    setIsAccountOpen(false);
    setIsBagOpen(true);
  }, []);

  const closeBag = useCallback(() => setIsBagOpen(false), []);

  const openSearch = useCallback(() => {
    setIsBagOpen(false);
    setIsAccountOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openAccount = useCallback(() => {
    setIsBagOpen(false);
    setIsSearchOpen(false);
    setIsAccountOpen(true);
  }, []);

  const closeAccount = useCallback(() => setIsAccountOpen(false), []);

  const addToCart = useCallback(
    (product: Product, size?: string, quantity = 1, color?: string) => {
      const resolvedSize = size || product.sizes[0] || 'One Size';
      const resolvedColor = color || product.color;
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.size === resolvedSize &&
            (item.color || item.product.color) === resolvedColor
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, size: resolvedSize, color: resolvedColor, quantity }];
      });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, size: string, color?: string) => {
      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.size === size &&
              (!color || (item.color || item.product.color) === color)
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number, color?: string) => {
      if (quantity <= 0) {
        setItems((prev) =>
          prev.filter(
            (item) =>
              !(
                item.product.id === productId &&
                item.size === size &&
                (!color || (item.color || item.product.color) === color)
              )
          )
        );
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId &&
          item.size === size &&
          (!color || (item.color || item.product.color) === color)
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setOrderNote('');
  }, []);

  const toggleSaved = useCallback((productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        orderNote,
        setOrderNote,
        isBagOpen,
        isSearchOpen,
        isAccountOpen,
        totalItems,
        subtotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        openBag,
        closeBag,
        openSearch,
        closeSearch,
        openAccount,
        closeAccount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        savedIds,
        toggleSaved,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
