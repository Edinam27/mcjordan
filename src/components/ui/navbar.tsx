'use client';

import Link from 'next/link';
import { ShoppingBag, Menu, X, Smartphone, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

import CartIcon from './cart-icon';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-midnight text-white p-1.5 rounded-lg group-hover:bg-gold transition-colors duration-300">
              <Smartphone size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-midnight">
              Mc Jordan <span className="text-gold">iShop</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm font-medium hover:text-gold transition-colors">
              Shop iPhones
            </Link>
            <Link href="/installments" className="text-sm font-medium hover:text-gold transition-colors">
              Installment Plans
            </Link>
            <Link href="/track-order" className="text-sm font-medium hover:text-gold transition-colors">
              Track Order
            </Link>
            
            <div className="flex items-center gap-4 border-l pl-4 border-gray-200">
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="relative">
                   <input 
                     type="text" 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     placeholder="Search..."
                     className="pl-3 pr-8 py-1.5 rounded-full border border-gray-300 text-sm focus:outline-none focus:border-gold w-48"
                     autoFocus
                   />
                   <button 
                     type="button" 
                     onClick={() => setIsSearchOpen(false)}
                     className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                   >
                     <X size={14} />
                   </button>
                </form>
              ) : (
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Search size={20} className="text-gray-600" />
                </button>
              )}
              <CartIcon />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link 
                href="/shop" 
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-50 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                Shop iPhones
              </Link>
              <Link 
                href="/installments" 
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-50 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                Installment Plans
              </Link>
              <Link 
                href="/track-order" 
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-50 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                Track Order
              </Link>
              <Link 
                href="/cart" 
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-50 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                My Cart (0)
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
