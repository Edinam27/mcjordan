import { getProductById } from "@/app/actions/product-actions";
import InstallmentForm from "@/components/features/installment-form";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function InstallmentApplyPage({ searchParams }: { searchParams: Promise<{ productId?: string }> }) {
  const { productId } = await searchParams;
  
  if (!productId) {
    return (
       <div className="max-w-7xl mx-auto px-4 py-20 text-center">
         <h2 className="text-2xl font-bold text-midnight">No Product Selected</h2>
         <p className="text-gray-500 mt-2 mb-6">Please select a product from our shop to apply for an installment plan.</p>
         <a href="/shop" className="px-6 py-3 bg-midnight text-white rounded-xl font-medium">Go to Shop</a>
       </div>
    );
  }

  const product = await getProductById(productId);
  if (!product) notFound();

  return (
    <div className="min-h-screen bg-off-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
           <h1 className="text-3xl lg:text-4xl font-bold text-midnight mb-3">Installment Application</h1>
           <p className="text-gray-500">Complete the form below to apply for your new device.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Product Summary Sidebar */}
           <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                 <h3 className="font-semibold text-gray-400 uppercase tracking-wide text-xs mb-4">Selected Device</h3>
                 <div className="relative aspect-square mb-4 bg-gray-50 rounded-xl">
                    <Image 
                      src={product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'} 
                      alt={product.name}
                      fill
                      className="object-contain p-4"
                    />
                 </div>
                 <h4 className="font-bold text-midnight text-lg">{product.name}</h4>
                 <div className="flex justify-between items-center mt-2 pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Cash Price</span>
                    <span className="font-bold text-midnight">GH₵ {product.priceFull.toLocaleString()}</span>
                 </div>
              </div>
           </div>

           {/* Form Area */}
           <div className="lg:col-span-2">
              <InstallmentForm product={product} />
           </div>
        </div>
      </div>
    </div>
  );
}
