'use client';

import { useCartStore } from '@/lib/store/cart';
import { ShoppingBag, Check } from 'lucide-react';
import { useState } from 'react';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    color: string;
    storage: string;
    condition: string;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      color: product.color,
      storage: product.storage,
      condition: product.condition,
      quantity: 1,
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdded}
      className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-full font-bold transition-all duration-300 ${
        isAdded 
          ? 'bg-green-600 text-white border-green-600' 
          : 'bg-midnight text-white hover:bg-gray-800 border border-transparent'
      }`}
    >
      {isAdded ? (
        <>
          <Check size={20} />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingBag size={20} />
          Add to Cart
        </>
      )}
    </button>
  );
}
