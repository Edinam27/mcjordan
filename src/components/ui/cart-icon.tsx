'use client';

import { useCartStore } from '@/lib/store/cart';
import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CartIcon() {
  const { items, toggleCart } = useCartStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <button className="relative p-2 text-midnight hover:text-gold transition-colors">
        <ShoppingBag size={24} />
      </button>
    );
  }

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <button 
      onClick={toggleCart}
      className="relative p-2 text-midnight hover:text-gold transition-colors group"
      aria-label="Open cart"
    >
      <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
          {itemCount}
        </span>
      )}
    </button>
  );
}
