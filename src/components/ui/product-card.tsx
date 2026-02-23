'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  condition: string;
  weeklyPrice?: number;
}

export default function ProductCard({ id, name, price, image, condition, weeklyPrice }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/product/${id}`}>
        <div className="relative aspect-[4/5] bg-gray-50 p-6">
          <div className="absolute top-3 right-3 z-10">
            <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide rounded-full ${
              condition === 'Pristine' 
                ? 'bg-gold/10 text-gold' 
                : 'bg-midnight/10 text-midnight'
            }`}>
              {condition}
            </span>
          </div>
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        
        <div className="p-5">
          <h3 className="font-semibold text-midnight text-lg mb-1 truncate">{name}</h3>
          
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-midnight">
              GH₵ {price.toLocaleString()}
            </span>
          </div>

          {weeklyPrice && (
            <div className="mb-4 text-xs text-gray-500 flex items-center gap-1">
              <span className="font-medium text-gold">
                or GH₵ {weeklyPrice.toLocaleString()} / week
              </span>
            </div>
          )}

          <button className="w-full py-2.5 bg-midnight text-white text-sm font-medium rounded-lg opacity-90 group-hover:opacity-100 group-hover:bg-gold transition-all">
            View Details
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
