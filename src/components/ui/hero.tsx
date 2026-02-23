'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-off-white pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600 mb-8 hover:border-gold/50 transition-colors cursor-default shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
              New Stock: iPhone 16 Series Available
              <ChevronRight size={12} className="text-gray-400" />
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold tracking-tight text-midnight mb-6 leading-[0.95] lg:leading-[0.9]">
              Own the <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-midnight via-gray-700 to-gray-900">future.</span>
            </h1>
            
            <p className="text-xl text-gray-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Premium Apple devices. Flexible installment plans. <br className="hidden lg:block" />
              No compromise on quality or your budget.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                href="/shop" 
                className="w-full sm:w-auto px-8 py-4 bg-midnight text-white font-medium rounded-full hover:bg-gray-900 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-midnight/10"
              >
                Shop Collection
              </Link>
              <Link 
                href="/installments" 
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-midnight font-medium hover:text-gold transition-colors flex items-center justify-center gap-2 group"
              >
                How it works <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
               <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                  ))}
               </div>
               <div className="flex flex-col items-start">
                  <div className="flex text-gold">
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <span>Trusted by 5,000+ Ghanaians</span>
               </div>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 relative w-full"
          >
            <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto">
               <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 to-transparent rounded-[3rem] -rotate-6 scale-95 opacity-50" />
               <div className="relative h-full w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-white/50 overflow-hidden flex items-center justify-center p-12">
                  <Image 
                    src="/iphone images/iphone 15 pro max (blue titanium).jpeg" 
                    alt="iPhone 15 Pro Max" 
                    width={500}
                    height={600}
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
               </div>
               
               {/* Floating Glass Cards */}
               <motion.div 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.5 }}
                 className="absolute -bottom-8 -left-8 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/20"
               >
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs">
                     40%
                   </div>
                   <div>
                     <p className="text-xs text-gray-500 font-medium">Down Payment</p>
                     <p className="text-sm font-bold text-midnight">Start Today</p>
                   </div>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
