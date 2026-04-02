import { useState, useEffect, useCallback } from 'react';
import type { Furniture, Order } from '@/types';
import { initialFurniture } from '@/data/initialData';

const FURNITURE_KEY = 'luxeliving_furniture';
const ORDERS_KEY = 'luxeliving_orders';

export function useFurnitureStore() {
  const [furniture, setFurniture] = useState<Furniture[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const storedFurniture = localStorage.getItem(FURNITURE_KEY);
    const storedOrders = localStorage.getItem(ORDERS_KEY);
    
    if (storedFurniture) {
      setFurniture(JSON.parse(storedFurniture));
    } else {
      setFurniture(initialFurniture);
      localStorage.setItem(FURNITURE_KEY, JSON.stringify(initialFurniture));
    }
    
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
    
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever furniture changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(FURNITURE_KEY, JSON.stringify(furniture));
    }
  }, [furniture, isLoaded]);

  // Save to localStorage whenever orders change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  const addFurniture = useCallback((newFurniture: Omit<Furniture, 'id' | 'createdAt' | 'updatedAt'>) => {
    const furniture: Furniture = {
      ...newFurniture,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setFurniture(prev => [furniture, ...prev]);
    return furniture;
  }, []);

  const updateFurniture = useCallback((id: string, updates: Partial<Furniture>) => {
    setFurniture(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    );
  }, []);

  const deleteFurniture = useCallback((id: string) => {
    setFurniture(prev => prev.filter(item => item.id !== id));
  }, []);

  const addOrder = useCallback((newOrder: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const order: Order = {
      ...newOrder,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setOrders(prev => [order, ...prev]);
    return order;
  }, []);

  const updateOrder = useCallback((id: string, updates: Partial<Order>) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id
          ? { ...order, ...updates, updatedAt: new Date().toISOString() }
          : order
      )
    );
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders(prev => prev.filter(order => order.id !== id));
  }, []);

  const getFurnitureById = useCallback((id: string) => {
    return furniture.find(item => item.id === id);
  }, [furniture]);

  const getOrderById = useCallback((id: string) => {
    return orders.find(order => order.id === id);
  }, [orders]);

  const getFurnitureByCategory = useCallback((category: Furniture['category']) => {
    return furniture.filter(item => item.category === category);
  }, [furniture]);

  const getFeaturedFurniture = useCallback(() => {
    return furniture.filter(item => item.featured && item.inStock);
  }, [furniture]);

  const getPendingOrders = useCallback(() => {
    return orders.filter(order => order.status === 'pending');
  }, [orders]);

  const getConfirmedOrders = useCallback(() => {
    return orders.filter(order => order.status === 'confirmed');
  }, [orders]);

  return {
    furniture,
    orders,
    isLoaded,
    addFurniture,
    updateFurniture,
    deleteFurniture,
    addOrder,
    updateOrder,
    deleteOrder,
    getFurnitureById,
    getOrderById,
    getFurnitureByCategory,
    getFeaturedFurniture,
    getPendingOrders,
    getConfirmedOrders,
  };
}
