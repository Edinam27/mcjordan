import Hero from "@/components/ui/hero";
import ProductCard from "@/components/ui/product-card";
import { getFeaturedProducts } from "@/app/actions/get-products";
import { ShieldCheck, CreditCard, Truck, Smartphone, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <div className="bg-white">
      <Hero />
      
      {/* Trust / Social Proof Section */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-400 mb-8 uppercase tracking-widest">
            The most trusted tech retailer in Ghana
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Placeholders for logos - replacing with text for now to keep it clean */}
             <span className="text-xl font-bold text-gray-300">Apple</span>
             <span className="text-xl font-bold text-gray-300">Samsung</span>
             <span className="text-xl font-bold text-gray-300">Google</span>
             <span className="text-xl font-bold text-gray-300">JBL</span>
          </div>
        </div>
      </section>

      {/* Core Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-midnight mb-4">Why Mc Jordan?</h2>
            <p className="text-gray-500 text-lg">We don't just sell phones. We deliver peace of mind, flexibility, and premium quality.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-off-white hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Pristine Quality</h3>
              <p className="text-gray-500 leading-relaxed">
                Every device undergoes a rigorous 30-point inspection. If it's not perfect, we don't sell it.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-off-white hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                <CreditCard size={28} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Flexible Payments</h3>
              <p className="text-gray-500 leading-relaxed">
                Pay 40% down and spread the rest over 6 months. No hidden fees, just simple installments.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-off-white hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                <Truck size={28} />
              </div>
              <h3 className="text-xl font-bold text-midnight mb-3">Fast Delivery</h3>
              <p className="text-gray-500 leading-relaxed">
                Same-day delivery within Accra. Secure nationwide shipping for all other regions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-midnight">Featured Collection</h2>
              <p className="text-gray-500 mt-2">Handpicked pristine devices just for you.</p>
            </div>
            <Link href="/shop" className="group flex items-center gap-2 text-midnight font-medium hover:text-gold transition-colors">
              View All Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.priceFull}
                image={product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'}
                condition={product.condition}
                weeklyPrice={product.priceWeekly40 || undefined}
              />
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
            <Link href="/shop" className="btn-secondary w-full justify-center">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-midnight mb-6">How Installments Work</h2>
              <p className="text-gray-500 text-lg mb-10">Get your dream phone today without breaking the bank. Our process is simple, transparent, and fast.</p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-midnight text-white flex items-center justify-center font-bold">1</div>
                  <div>
                    <h3 className="text-lg font-bold text-midnight mb-1">Choose your device</h3>
                    <p className="text-gray-500">Browse our collection and select the phone that fits your needs.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-midnight text-white flex items-center justify-center font-bold">2</div>
                  <div>
                    <h3 className="text-lg font-bold text-midnight mb-1">Apply in minutes</h3>
                    <p className="text-gray-500">Fill out a simple form. No paperwork, just a quick digital check.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-midnight text-white flex items-center justify-center font-bold">3</div>
                  <div>
                    <h3 className="text-lg font-bold text-midnight mb-1">Pick up & Pay later</h3>
                    <p className="text-gray-500">Pay 40% down, pick up your phone, and pay the rest weekly.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Link href="/installments" className="text-gold font-medium hover:underline underline-offset-4 flex items-center gap-2">
                  Learn more about requirements <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 to-transparent rounded-full blur-3xl opacity-30" />
              <div className="relative bg-off-white rounded-3xl p-8 border border-gray-100 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <Smartphone size={20} className="text-gray-600" />
                      </div>
                      <div>
                        <p className="font-bold text-midnight">iPhone 13 Pro</p>
                        <p className="text-xs text-gray-400">128GB • Graphite</p>
                      </div>
                    </div>
                    <CheckCircle2 size={20} className="text-green-500" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm opacity-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <CreditCard size={20} className="text-gray-600" />
                      </div>
                      <div>
                        <p className="font-bold text-midnight">Payment Plan</p>
                        <p className="text-xs text-gray-400">6 Months • Weekly</p>
                      </div>
                    </div>
                    <div className="h-2 w-12 bg-gray-200 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion Section */}
      <section className="py-24 bg-midnight relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-800/20 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to upgrade?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have upgraded their tech life with Mc Jordan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="px-8 py-4 bg-white text-midnight font-bold rounded-full hover:bg-gray-100 transition-colors">
              Shop Now
            </Link>
            <Link href="/contact" className="px-8 py-4 bg-transparent border border-gray-700 text-white font-medium rounded-full hover:bg-gray-800 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
