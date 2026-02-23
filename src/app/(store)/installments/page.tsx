import Link from 'next/link';
import { CheckCircle, CreditCard, Truck, FileText } from 'lucide-react';

export const metadata = {
  title: "iPhone Installment Plans Ghana | Pay Small-Small | Mc Jordan iShop",
  description: "Get your iPhone today and pay small-small! Flexible weekly/monthly payment plans in Ghana. Low 40% down payment. No bank account needed.",
};

export default function InstallmentsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-midnight text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Own Your Dream iPhone Today</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Don't let the full price hold you back. With our flexible installment plans, you can pay small small.
          </p>
        </div>
      </div>

      {/* How it Works */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-midnight mb-16">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10" />

          {/* Step 1 */}
          <div className="text-center bg-white p-4">
            <div className="w-24 h-24 mx-auto bg-off-white rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-sm">
              <FileText size={32} className="text-gold" />
            </div>
            <h3 className="text-xl font-bold text-midnight mb-3">1. Apply Online</h3>
            <p className="text-gray-500">Choose your device and fill out a simple application form. Upload your Ghana Card and selfie.</p>
          </div>

          {/* Step 2 */}
          <div className="text-center bg-white p-4">
            <div className="w-24 h-24 mx-auto bg-off-white rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-sm">
              <CheckCircle size={32} className="text-gold" />
            </div>
            <h3 className="text-xl font-bold text-midnight mb-3">2. Get Approved</h3>
            <p className="text-gray-500">We review your application within 24 hours. Once approved, you'll receive a notification.</p>
          </div>

          {/* Step 3 */}
          <div className="text-center bg-white p-4">
            <div className="w-24 h-24 mx-auto bg-off-white rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-sm">
              <CreditCard size={32} className="text-gold" />
            </div>
            <h3 className="text-xl font-bold text-midnight mb-3">3. Make Down Payment</h3>
            <p className="text-gray-500">Pay the initial 40% or 60% deposit via Paystack (Mobile Money or Card).</p>
          </div>

          {/* Step 4 */}
          <div className="text-center bg-white p-4">
            <div className="w-24 h-24 mx-auto bg-off-white rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-sm">
              <Truck size={32} className="text-gold" />
            </div>
            <h3 className="text-xl font-bold text-midnight mb-3">4. Receive Device</h3>
            <p className="text-gray-500">Your iPhone is delivered to you immediately after the down payment!</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link href="/shop" className="inline-block px-10 py-4 bg-midnight text-white font-medium rounded-xl hover:bg-gold transition-colors shadow-lg shadow-midnight/20">
            Start Shopping Now
          </Link>
        </div>
      </div>

      {/* Monetary Breakdown Section */}
      <div className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-center text-midnight mb-4">Payment Plan Breakdown</h2>
           <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
             Here's a breakdown of how our installment plans work using an example of an item worth <strong>GH₵ 5,000</strong>.
           </p>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* 40% Plan Card */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-transparent hover:border-gold/30 transition-all">
                 <div className="text-center mb-6">
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Standard Plan</span>
                    <h3 className="text-2xl font-bold text-midnight mt-2">40% Down Payment</h3>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Item Price</span>
                       <span className="font-bold text-midnight">GH₵ 5,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Initial Deposit (40%)</span>
                       <span className="font-bold text-gold">GH₵ 2,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Balance Remaining</span>
                       <span className="font-bold text-midnight">GH₵ 3,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100 bg-gray-50 px-2 rounded-lg">
                       <span className="text-gray-600">Weekly Payment (12 weeks)</span>
                       <span className="font-bold text-midnight">GH₵ 250</span>
                    </div>
                    <div className="flex justify-between items-center py-3 px-2 rounded-lg">
                       <span className="text-gray-600">Monthly Payment (3 months)</span>
                       <span className="font-bold text-midnight">GH₵ 1,000</span>
                    </div>
                 </div>
              </div>

              {/* 60% Plan Card */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-gold/20 relative overflow-hidden">
                 <div className="absolute top-0 right-0 bg-gold text-white text-xs font-bold px-3 py-1 rounded-bl-lg">RECOMMENDED</div>
                 <div className="text-center mb-6">
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Premium Plan</span>
                    <h3 className="text-2xl font-bold text-midnight mt-2">60% Down Payment</h3>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Item Price</span>
                       <span className="font-bold text-midnight">GH₵ 5,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Initial Deposit (60%)</span>
                       <span className="font-bold text-gold">GH₵ 3,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                       <span className="text-gray-600">Balance Remaining</span>
                       <span className="font-bold text-midnight">GH₵ 2,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100 bg-gray-50 px-2 rounded-lg">
                       <span className="text-gray-600">Weekly Payment (12 weeks)</span>
                       <span className="font-bold text-midnight">GH₵ 167</span>
                    </div>
                    <div className="flex justify-between items-center py-3 px-2 rounded-lg">
                       <span className="text-gray-600">Monthly Payment (3 months)</span>
                       <span className="font-bold text-midnight">GH₵ 667</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-off-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-midnight mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-midnight mb-2">What documents do I need?</h3>
              <p className="text-gray-600">You need a valid Ghana Card, a clear selfie, and proof of income (e.g., pay slip or bank statement) is optional but increases approval chances.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-midnight mb-2">How long does the approval take?</h3>
              <p className="text-gray-600">Most applications are reviewed within 24 hours.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-midnight mb-2">Can I pay off early?</h3>
              <p className="text-gray-600">Yes! You can pay off your remaining balance at any time with no extra fees.</p>
            </div>
             <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-midnight mb-2">Is the phone locked?</h3>
              <p className="text-gray-600">No, the phones are factory unlocked. However, we may install remote management software until the payment is complete.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
