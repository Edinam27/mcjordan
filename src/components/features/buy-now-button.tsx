'use client';

import { initializePaystackTransaction } from "@/app/actions/paystack";
import { useRouter } from "next/navigation";

export default function BuyNowButton({ product }: { product: any }) {
    const router = useRouter();

    const handleBuyNow = async () => {
        // In a real app, this would add to cart or go to a checkout page
        // For this demo, we simulate a direct payment initialization
        const reference = `BUY-${Date.now()}-${product.id}`;
        const res = await initializePaystackTransaction(
            "customer@example.com", 
            product.priceFull, 
            reference
        );

        if (res.success && res.authorization_url) {
            router.push(res.authorization_url);
        }
    };

    return (
        <button 
            onClick={handleBuyNow}
            className="w-full py-4 bg-white border border-gray-200 text-midnight font-medium rounded-xl hover:bg-gray-50 transition-colors"
        >
            Buy Now (Full Payment)
        </button>
    );
}
