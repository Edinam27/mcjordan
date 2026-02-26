import ProductCard from "@/components/ui/product-card";
import { getAllProducts } from "@/app/actions/product-actions";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Shop iPhones in Ghana | Brand New & UK Used | Mc Jordan iShop",
  description: "Browse the best iPhone deals in Ghana. iPhone 16, 15, 14, 13 Series available. Pay Small-Small (Installments) or Buy Outright. Factory Unlocked & Warranty included.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ series?: string; search?: string }> }) {
  const { series, search } = await searchParams;
  const products = await getAllProducts({ series, search });

  const title = search 
    ? `Search results for "${search}"`
    : series 
      ? `Shop iPhone ${series} Series`
      : "Shop iPhones";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-midnight mb-4">{title}</h1>
        <p className="text-gray-500">Find your perfect device with our flexible payment plans.</p>
      </div>

      {/* Filters could go here in future */}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.model}
              price={product.priceFull}
              image={product.images[0]?.url || '/iphone images/iphone 13 (black).jpg'}
              condition={product.condition}
              weeklyPrice={product.priceWeekly40 || undefined}
            />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p>No products found. Please check back later.</p>
        </div>
      )}
    </div>
  );
}
