import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Truck, Clock } from "lucide-react";
import { getUniqueModels } from "@/app/actions/product-actions";
import ProductCard from "@/components/ui/product-card";

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const featuredProducts = await getUniqueModels();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-midnight overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-black/40 to-transparent z-10" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-gold text-sm font-medium">
                <Star size={16} className="fill-gold" />
                <span>Premium Quality Guaranteed</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                Upgrade to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">
                  Excellence
                </span>
              </h1>
              
              <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
                Experience the luxury of pristine iPhones with our flexible installment plans. 
                Pay small small, live big.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/shop" 
                  className="px-8 py-4 bg-gold text-midnight font-bold rounded-xl hover:bg-white hover:text-midnight transition-all flex items-center justify-center gap-2"
                >
                  Shop Collection <ArrowRight size={20} />
                </Link>
                <Link 
                  href="/installments" 
                  className="px-8 py-4 bg-white/5 text-white backdrop-blur-sm border border-white/10 font-medium rounded-xl hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  View Plans
                </Link>
              </div>
              
              <div className="pt-8 border-t border-white/10 flex gap-8 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-gold" />
                  <span>12 Month Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={18} className="text-gold" />
                  <span>Nationwide Delivery</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block h-[600px] w-full">
               {/* Using a static placeholder or a specific nice image from public */}
               <div className="relative w-full h-full">
                 <Image
                    src="/iphone-images/iphone 15 pro max (blue titanium).jpeg"
                    alt="iPhone 15 Pro Max"
                    fill
                    className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                    priority
                 />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-midnight/5 rounded-xl flex items-center justify-center text-midnight mb-6">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Flexible Installments</h3>
              <p className="text-gray-500">Pay 40% or 60% down and spread the rest over 3 months. No hidden fees.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-midnight/5 rounded-xl flex items-center justify-center text-midnight mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Pristine Condition</h3>
              <p className="text-gray-500">Every device passes our rigorous 30-point inspection check.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-midnight/5 rounded-xl flex items-center justify-center text-midnight mb-6">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Instant Delivery</h3>
              <p className="text-gray-500">Receive your phone immediately after your first down payment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-midnight mb-2">Latest Arrivals</h2>
            <p className="text-gray-500">Discover our curated collection of premium iPhones.</p>
          </div>
          <Link href="/shop" className="text-gold font-medium hover:text-midnight transition-colors flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.model} // Display Model Name only (e.g. iPhone 13)
              price={product.priceFull}
              image={product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'}
              condition={product.condition}
              weeklyPrice={product.priceWeekly40 || undefined}
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-midnight py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready for an Upgrade?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Join thousands of satisfied customers in Ghana who trust Mc Jordan iShop.
          </p>
          <Link 
            href="/installments" 
            className="inline-block px-10 py-4 bg-gold text-midnight font-bold rounded-xl hover:bg-white transition-all shadow-lg shadow-gold/20"
          >
            Start Your Application
          </Link>
        </div>
      </section>
    </div>
  );
}
