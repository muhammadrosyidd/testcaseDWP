import { useState, useMemo } from 'react';
import type { CartItem } from '../types/types';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const total = useMemo(() => 
    cart.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0), 
    [cart]
  );

  const addItem = (item: CartItem) => 
    setCart((prev) => prev.find((i) => i.id === item.id) ? prev : [...prev, item]);

  const removeItem = (id: string) => 
    setCart((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => setCart([]);

  return { cart, total, addItem, removeItem, clearCart };
}
