import { useState, useEffect, useCallback } from 'react';
import type { CartItem, Furniture } from '@/types';

const CART_KEY = 'luxeliving_cart';

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem(CART_KEY);
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  const addToCart = useCallback((furniture: Furniture, quantity: number = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.furniture.id === furniture.id);
      if (existingItem) {
        return prev.map(item =>
          item.furniture.id === furniture.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { furniture, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((furnitureId: string) => {
    setCartItems(prev => prev.filter(item => item.furniture.id !== furnitureId));
  }, []);

  const updateQuantity = useCallback((furnitureId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(furnitureId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.furniture.id === furnitureId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => {
      return total + item.furniture.price * item.quantity;
    }, 0);
  }, [cartItems]);

  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const isInCart = useCallback((furnitureId: string) => {
    return cartItems.some(item => item.furniture.id === furnitureId);
  }, [cartItems]);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    isInCart,
  };
}
