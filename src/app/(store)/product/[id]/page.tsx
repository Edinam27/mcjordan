import { getProductById, getProductVariants } from "@/app/actions/product-actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Check, Shield, Truck, Calendar, Smartphone, Box, Zap, Lock, Camera, Star } from "lucide-react";
import { generateProductJsonLd, generateBreadcrumbJsonLd } from "@/lib/json-ld";
import { getSpecsForModel } from "@/lib/specs";
import AddToCartButton from "@/components/features/add-to-cart-button";
import BuyNowButton from "@/components/features/buy-now-button";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product Not Found" };
  
  const conditionText = product.condition === 'New' ? 'Brand New' : 'UK Used';

  return {
    title: `${conditionText} ${product.name} Price in Ghana | Pay Small-Small`,
    description: `Buy ${conditionText} ${product.name} (${product.storage}, ${product.color}) in Ghana. Grade A+ Quality. Pay Small-Small (Installments) or Swap. Free Delivery.`,
    keywords: [`${product.name} price Ghana`, `Buy ${product.name} Accra`, `${product.name} UK Used`, `${product.name} installments`],
    openGraph: {
      title: `${conditionText} ${product.name} - Buy Now Pay Later`,
      description: `Get the ${product.name} with just 40% down payment. Free delivery in Accra.`,
      images: [product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'],
    }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const variants = await getProductVariants(product.model);
  const jsonLd = generateProductJsonLd(product);
  const breadcrumbLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'iPhones', url: '/shop' },
    { name: product.name, url: `/product/${product.id}` },
  ]);
  const specs = getSpecsForModel(product.model);

  // Derive unique colors and storages from variants
  const uniqueColors = Array.from(new Set(variants.map(v => v.color)));
  const uniqueStorages = Array.from(new Set(variants.map(v => v.storage)));

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      
      {/* Breadcrumb / Top Bar */}
      <div className="border-b border-gray-100 bg-off-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-midnight">Home</Link> 
          <span className="mx-2">/</span> 
          <Link href="/shop" className="hover:text-midnight">iPhones</Link>
          <span className="mx-2">/</span>
          <span className="text-midnight font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Left: Image Gallery */}
          <div className="lg:w-1/2">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] bg-off-white rounded-[2.5rem] overflow-hidden mb-6 border border-gray-100">
                 {product.condition === 'Pristine' && (
                    <div className="absolute top-6 left-6 z-10 bg-midnight text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                        <Star size={14} className="text-gold fill-gold" />
                        Pristine Condition
                    </div>
                 )}
                <Image
                  src={product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'}
                  alt={product.name}
                  fill
                  className="object-contain p-12 hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-off-white rounded-2xl">
                    <Shield size={24} className="mx-auto mb-2 text-midnight" />
                    <p className="text-xs font-medium text-gray-600">12 Month Warranty</p>
                </div>
                <div className="p-4 bg-off-white rounded-2xl">
                    <Truck size={24} className="mx-auto mb-2 text-midnight" />
                    <p className="text-xs font-medium text-gray-600">Free Delivery</p>
                </div>
                <div className="p-4 bg-off-white rounded-2xl">
                    <Check size={24} className="mx-auto mb-2 text-midnight" />
                    <p className="text-xs font-medium text-gray-600">30-Point Check</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="lg:w-1/2">
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-midnight mb-4 tracking-tight">{product.model}</h1>
                <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-3xl font-bold text-midnight">GH₵ {product.priceFull.toLocaleString()}</span>
                    
                    {product.condition === 'Pristine' && (
                        <span className="text-sm text-gray-500 line-through">GH₵ {(product.priceFull * 1.2).toLocaleString()}</span>
                    )}
                    
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold uppercase tracking-wide">
                        In Stock
                    </span>
                </div>
              </div>

              {/* Installment Highlight */}
              <div className="bg-gradient-to-br from-midnight to-slate-900 rounded-2xl p-6 mb-10 text-white shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity" />
                
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2 text-gold font-bold uppercase tracking-wider text-xs">
                        <Calendar size={14} /> Pay Later Option
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Pay just GH₵ {product.priceDown40?.toLocaleString()} today</h3>
                    <div className="flex flex-col sm:flex-row gap-6 text-sm text-gray-300">
                        <div>
                            <span className="block text-gray-400 text-xs uppercase">Weekly</span>
                            <span className="font-bold text-white text-lg">GH₵ {product.priceWeekly40?.toLocaleString()}</span>
                        </div>
                        <div className="sm:border-l border-gray-700 sm:pl-6">
                            <span className="block text-gray-400 text-xs uppercase">Duration</span>
                            <span className="font-bold text-white text-lg">6 Months</span>
                        </div>
                    </div>
                </div>
              </div>

              {/* Variants Selector */}
              <div className="space-y-8 mb-10">
                  {/* Colors */}
                  <div>
                      <h3 className="text-sm font-bold text-midnight uppercase tracking-wide mb-4">Select Finish</h3>
                      <div className="flex flex-wrap gap-3">
                          {uniqueColors.map(color => {
                               const targetId = variants.find(v => v.color === color && v.condition === product.condition)?.id 
                                              || variants.find(v => v.color === color)?.id;
                               
                               if (!targetId) return null;

                               const isSelected = product.color === color;

                               return (
                                  <Link 
                                      key={color} 
                                      href={`/product/${targetId}`}
                                      className={`group relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                                          isSelected
                                          ? 'bg-off-white text-midnight ring-2 ring-midnight shadow-sm' 
                                          : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'
                                      }`}
                                  >
                                      {color}
                                      {isSelected && (
                                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-white" />
                                      )}
                                  </Link>
                               );
                          })}
                      </div>
                  </div>

                  {/* Storage */}
                  <div>
                      <h3 className="text-sm font-bold text-midnight uppercase tracking-wide mb-4">Storage Capacity</h3>
                      <div className="flex flex-wrap gap-3">
                          {uniqueStorages.map(storage => {
                               const targetId = variants.find(v => v.storage === storage && v.color === product.color && v.condition === product.condition)?.id
                                              || variants.find(v => v.storage === storage)?.id;
                               
                               if (!targetId) return null;
                               const isSelected = product.storage === storage;

                               return (
                                  <Link 
                                      key={storage} 
                                      href={`/product/${targetId}`}
                                      className={`min-w-[5rem] text-center px-4 py-3 rounded-xl border text-sm font-bold transition-all duration-300 ${
                                          isSelected
                                          ? 'border-midnight bg-midnight text-white shadow-lg transform scale-105' 
                                          : 'border-gray-200 text-gray-600 hover:border-gray-400 bg-white'
                                      }`}
                                  >
                                      {storage}
                                  </Link>
                               );
                          })}
                      </div>
                  </div>
                   
                   {/* Condition */}
                  <div>
                      <h3 className="text-sm font-bold text-midnight uppercase tracking-wide mb-4">Condition</h3>
                      <div className="grid grid-cols-2 gap-4">
                          {['Pristine', 'New'].map(cond => {
                               const targetId = variants.find(v => v.condition === cond && v.color === product.color && v.storage === product.storage)?.id
                                              || variants.find(v => v.condition === cond)?.id;
                               
                               if (!targetId) return null;
                               const isSelected = product.condition === cond;

                               return (
                                  <Link 
                                      key={cond} 
                                      href={`/product/${targetId}`}
                                      className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${
                                          isSelected
                                          ? 'border-gold bg-gold/5' 
                                          : 'border-gray-100 hover:border-gray-200 bg-white'
                                      }`}
                                  >
                                      <div className="flex items-center justify-between mb-1">
                                          <span className={`font-bold ${isSelected ? 'text-midnight' : 'text-gray-600'}`}>{cond}</span>
                                          {isSelected && <Check size={16} className="text-gold" />}
                                      </div>
                                      <span className="text-xs text-gray-500">
                                          {cond === 'New' ? 'Brand new sealed box' : 'Like new, fully tested'}
                                      </span>
                                  </Link>
                               );
                          })}
                      </div>
                  </div>
              </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 mb-12">
                <div className="flex gap-4">
                    <AddToCartButton product={{
                        id: product.id,
                        name: product.name,
                        price: product.priceFull,
                        image: product.images[0]?.url || '/iphone images/iphone 13 (black).jpg',
                        color: product.color,
                        storage: product.storage,
                        condition: product.condition
                    }} />
                </div>
                <div className="text-center">
                    <p className="text-xs text-gray-400 mb-2">Secure checkout powered by Paystack</p>
                    <div className="flex justify-center gap-2 opacity-50 grayscale">
                         {/* Payment icons could go here */}
                    </div>
                </div>
            </div>

            {/* Specs Accordion / List */}
            <div className="border-t border-gray-100 pt-10">
                <h3 className="text-lg font-bold text-midnight mb-6">Technical Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg text-gray-500"><Smartphone size={20} /></div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Display</p>
                            <p className="text-sm font-medium text-midnight">{specs?.display || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg text-gray-500"><Zap size={20} /></div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Processor</p>
                            <p className="text-sm font-medium text-midnight">{specs?.chip || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg text-gray-500"><Camera size={20} /></div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Camera</p>
                            <p className="text-sm font-medium text-midnight">{specs?.camera || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg text-gray-500"><Lock size={20} /></div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Security</p>
                            <p className="text-sm font-medium text-midnight">{specs?.security || 'Face ID'}</p>
                        </div>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
