import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccessPage({ searchParams }: { searchParams: { reference: string, amount: string } }) {
  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-midnight mb-2">Payment Successful!</h1>
        <p className="text-gray-500 mb-6">
          Thank you for your payment. Your transaction reference is <span className="font-mono text-xs bg-gray-100 p-1 rounded">{searchParams.reference}</span>
        </p>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-8">
            <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Amount Paid</span>
                <span className="font-bold text-midnight">GH₵ {parseFloat(searchParams.amount || '0').toLocaleString()}</span>
            </div>
             <div className="flex justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <span className="font-bold text-green-600 uppercase">Completed</span>
            </div>
        </div>

        <Link 
          href="/shop" 
          className="block w-full py-3 bg-midnight text-white rounded-xl font-medium hover:bg-gold transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
