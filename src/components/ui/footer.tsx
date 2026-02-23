import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-midnight text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">
              Mc Jordan <span className="text-gold">iShop</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ghana's premier destination for pristine iPhones. Flexible installment plans designed for your lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/shop?series=16" className="hover:text-white transition-colors">iPhone 16 Series</Link></li>
              <li><Link href="/shop?series=15" className="hover:text-white transition-colors">iPhone 15 Series</Link></li>
              <li><Link href="/shop?series=14" className="hover:text-white transition-colors">iPhone 14 Series</Link></li>
              <li><Link href="/shop?series=13" className="hover:text-white transition-colors">iPhone 13 Series</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/installments" className="hover:text-white transition-colors">How Installments Work</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>Accra, Ghana<br/>Circle, Odo Rice Building</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+233 55 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <span>support@mcjordanishop.com</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Mc Jordan iShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
