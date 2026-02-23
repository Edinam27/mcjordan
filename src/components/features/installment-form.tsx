'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { submitInstallmentApplication } from '@/app/actions/installments';
import { initializePaystackTransaction } from '@/app/actions/paystack';
import { useRouter } from 'next/navigation';

export default function InstallmentForm({ product }: { product: any }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  // Determine initial plan from URL or default
  const initialPlan = searchParams.get('plan') || 'WEEKLY_40';
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [downPaymentType, setDownPaymentType] = useState<'40' | '60'>(initialPlan.includes('60') ? '60' : '40');

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    formData.append('productId', product.id);
    formData.append('planType', selectedPlan);
    
    const result = await submitInstallmentApplication(formData);
    
    setIsSubmitting(false);
    if (result?.success) {
       setStep(4); // Success Step
    } else {
       setMessage(result?.message || 'Something went wrong');
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
      {/* Progress Steps */}
      <div className="flex justify-between mb-8 relative">
         <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>
         {[1, 2, 3].map((i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= i ? 'bg-midnight text-white' : 'bg-gray-100 text-gray-400'}`}>
              {i}
            </div>
         ))}
      </div>

      <form action={handleSubmit}>
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-bold text-midnight mb-6">Select Your Plan</h3>
            
            <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
               <button
                 type="button"
                 onClick={() => { setDownPaymentType('40'); setSelectedPlan('WEEKLY_40'); }}
                 className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${downPaymentType === '40' ? 'bg-white shadow text-midnight' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 40% Down Payment
               </button>
               <button
                 type="button"
                 onClick={() => { setDownPaymentType('60'); setSelectedPlan('WEEKLY_60'); }}
                 className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${downPaymentType === '60' ? 'bg-white shadow text-midnight' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 60% Down Payment
               </button>
            </div>

            <div className="space-y-4">
               {downPaymentType === '40' ? (
                 <>
                   <label className={`block p-4 border rounded-xl cursor-pointer transition-all ${selectedPlan === 'WEEKLY_40' ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-gray-200 hover:border-gray-300'}`}>
                     <input type="radio" name="plan" value="WEEKLY_40" checked={selectedPlan === 'WEEKLY_40'} onChange={(e) => setSelectedPlan(e.target.value)} className="hidden" />
                     <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-midnight">40% Down - Weekly</span>
                          <div className="text-sm text-gray-500">Pay GH₵ {product.priceDown40?.toLocaleString() || '0'} now</div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-gold">GH₵ {product.priceWeekly40?.toLocaleString() || '0'}</span>
                           <span className="text-xs text-gray-400">/ week</span>
                        </div>
                     </div>
                   </label>

                   <label className={`block p-4 border rounded-xl cursor-pointer transition-all ${selectedPlan === 'MONTHLY_40' ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-gray-200 hover:border-gray-300'}`}>
                     <input type="radio" name="plan" value="MONTHLY_40" checked={selectedPlan === 'MONTHLY_40'} onChange={(e) => setSelectedPlan(e.target.value)} className="hidden" />
                     <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-midnight">40% Down - Monthly</span>
                          <div className="text-sm text-gray-500">Pay GH₵ {product.priceDown40?.toLocaleString() || '0'} now</div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-gold">GH₵ {product.priceMonthly40?.toLocaleString() || '0'}</span>
                           <span className="text-xs text-gray-400">/ month</span>
                        </div>
                     </div>
                   </label>
                 </>
               ) : (
                 <>
                   <label className={`block p-4 border rounded-xl cursor-pointer transition-all ${selectedPlan === 'WEEKLY_60' ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-gray-200 hover:border-gray-300'}`}>
                     <input type="radio" name="plan" value="WEEKLY_60" checked={selectedPlan === 'WEEKLY_60'} onChange={(e) => setSelectedPlan(e.target.value)} className="hidden" />
                     <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-midnight">60% Down - Weekly</span>
                          <div className="text-sm text-gray-500">Pay GH₵ {product.priceDown60?.toLocaleString() || '0'} now</div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-gold">GH₵ {product.priceWeekly60?.toLocaleString() || '0'}</span>
                           <span className="text-xs text-gray-400">/ week</span>
                        </div>
                     </div>
                   </label>

                   <label className={`block p-4 border rounded-xl cursor-pointer transition-all ${selectedPlan === 'MONTHLY_60' ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-gray-200 hover:border-gray-300'}`}>
                     <input type="radio" name="plan" value="MONTHLY_60" checked={selectedPlan === 'MONTHLY_60'} onChange={(e) => setSelectedPlan(e.target.value)} className="hidden" />
                     <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-midnight">60% Down - Monthly</span>
                          <div className="text-sm text-gray-500">Pay GH₵ {product.priceDown60?.toLocaleString() || '0'} now</div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-gold">GH₵ {product.priceMonthly60?.toLocaleString() || '0'}</span>
                           <span className="text-xs text-gray-400">/ month</span>
                        </div>
                     </div>
                   </label>
                 </>
               )}
            </div>

            <button type="button" onClick={() => setStep(2)} className="w-full mt-8 py-3 bg-midnight text-white rounded-xl font-medium hover:bg-gray-900 transition-colors">
              Continue to Personal Details
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-bold text-midnight mb-6">Personal Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input name="customerName" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input name="customerEmail" type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input name="customerPhone" type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="055 123 4567" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                <textarea name="address" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="House No, Street Name, City" rows={3} />
              </div>
            </div>
             <div className="flex gap-4 mt-8">
               <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">Back</button>
               <button type="button" onClick={() => setStep(3)} className="flex-1 py-3 bg-midnight text-white rounded-xl font-medium hover:bg-gray-900 transition-colors">Continue to Documents</button>
             </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
             <h3 className="text-xl font-bold text-midnight mb-6">Upload Documents (KYC)</h3>
             <p className="text-sm text-gray-500 mb-6">To verify your identity, please upload clear photos of the following.</p>
             
             <div className="space-y-6">
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-gold/50 transition-colors cursor-pointer">
                   <div className="text-gold mb-2 font-medium">Ghana Card (Front)</div>
                   <input type="file" name="ghanaCardFront" className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold/10 file:text-gold hover:file:bg-gold/20" />
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-gold/50 transition-colors cursor-pointer">
                   <div className="text-gold mb-2 font-medium">Selfie</div>
                   <input type="file" name="selfie" className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold/10 file:text-gold hover:file:bg-gold/20" />
                </div>
             </div>

             {message && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                  {message}
                </div>
             )}

             <div className="flex gap-4 mt-8">
               <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">Back</button>
               <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-midnight text-white rounded-xl font-medium hover:bg-gray-900 transition-colors disabled:opacity-70 flex justify-center items-center">
                 {isSubmitting ? (
                   <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                 ) : (
                   'Submit Application'
                 )}
               </button>
             </div>
             <p className="text-xs text-gray-400 mt-4 text-center">
               By submitting, you agree to pay a non-refundable shipping/processing fee of GH₵ 50.
             </p>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
             <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
             </div>
             <h3 className="text-2xl font-bold text-midnight mb-2">Application Received!</h3>
             <p className="text-gray-500 max-w-md mx-auto mb-8">
               Your application for the <strong>{product.name}</strong> has been submitted successfully. 
               Our team will review your documents within 24 hours.
             </p>
             <button type="button" className="px-8 py-3 bg-midnight text-white rounded-xl font-medium hover:bg-gray-900 transition-colors">
               Pay Shipping Fee (GH₵ 50)
             </button>
          </motion.div>
        )}
      </form>
    </div>
  );
}
