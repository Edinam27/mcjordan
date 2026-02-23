'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/lib/store/cart';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Lock, ChevronLeft, CreditCard, CalendarClock } from 'lucide-react';
import { createOrder } from '@/app/actions/order-actions';
import { initializePaystackTransaction } from '@/app/actions/paystack';

interface CheckoutFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const [isMounted, setIsMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentOption, setPaymentOption] = useState<'full' | 'installment40' | 'installment60'>('full');
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormValues>();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const totalAmount = total();
  
  // Down Payments
  const downPayment40 = totalAmount * 0.40;
  const downPayment60 = totalAmount * 0.60;
  
  const amountToPay = 
    paymentOption === 'full' ? totalAmount : 
    paymentOption === 'installment40' ? downPayment40 : 
    downPayment60;

  const onSubmit = async (data: CheckoutFormValues) => {
    setIsProcessing(true);
    
    try {
      const customerName = `${data.firstName} ${data.lastName}`;
      
      let paymentType: 'FULL' | 'INSTALLMENT_40' | 'INSTALLMENT_60' = 'FULL';
      if (paymentOption === 'installment40') paymentType = 'INSTALLMENT_40';
      if (paymentOption === 'installment60') paymentType = 'INSTALLMENT_60';

      // 1. Create Order
      const orderResult = await createOrder({
        customerName,
        customerEmail: data.email,
        customerPhone: data.phone,
        address: `${data.address}, ${data.city}`,
        items: items.map(item => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price
        })),
        totalAmount,
        paymentType,
        initialPayment: amountToPay
      });

      if (!orderResult.success || !orderResult.orderId) {
        alert('Failed to create order. Please try again.');
        setIsProcessing(false);
        return;
      }

      // 2. Initialize Payment
      const paystackResult = await initializePaystackTransaction(
        data.email,
        amountToPay,
        orderResult.orderId
      );

      if (paystackResult.success && paystackResult.authorization_url) {
        window.location.href = paystackResult.authorization_url;
      } else {
        alert('Payment initialization failed.');
      }

    } catch (error) {
      console.error(error);
      alert('An unexpected error occurred.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-midnight mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any items yet.</p>
        <Link href="/shop" className="btn-primary px-8 py-3 rounded-full">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8 flex items-center gap-4">
                <Link href="/shop" className="text-gray-500 hover:text-midnight transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-3xl font-bold text-midnight">Checkout</h1>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                
                {/* Left: Shipping Form */}
                <div className="flex-1">
                    <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        
                        {/* Contact Info */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-midnight mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 bg-midnight text-white rounded-full flex items-center justify-center text-sm">1</span>
                                Contact Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">First Name</label>
                                    <input 
                                        {...register('firstName', { required: true })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="Kwame"
                                    />
                                    {errors.firstName && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                                    <input 
                                        {...register('lastName', { required: true })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="Mensah"
                                    />
                                    {errors.lastName && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input 
                                        {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="kwame@example.com"
                                    />
                                    {errors.email && <span className="text-red-500 text-xs">Valid email required</span>}
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                    <input 
                                        {...register('phone', { required: true })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="024 123 4567"
                                    />
                                    {errors.phone && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-midnight mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 bg-midnight text-white rounded-full flex items-center justify-center text-sm">2</span>
                                Shipping Details
                            </h2>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Address / Location</label>
                                    <input 
                                        {...register('address', { required: true })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="House No, Street Name, Landmark"
                                    />
                                    {errors.address && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">City / Town</label>
                                    <input 
                                        {...register('city', { required: true })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                        placeholder="Accra"
                                    />
                                    {errors.city && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                            </div>
                        </div>

                        {/* Payment Options */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-midnight mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 bg-midnight text-white rounded-full flex items-center justify-center text-sm">3</span>
                                Payment Method
                            </h2>
                            <div className="space-y-4">
                                {/* Full Payment */}
                                <div 
                                    onClick={() => setPaymentOption('full')}
                                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                                        paymentOption === 'full' 
                                            ? 'border-gold bg-gold/5' 
                                            : 'border-gray-100 hover:border-gray-200'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            <CreditCard className={paymentOption === 'full' ? 'text-gold' : 'text-gray-400'} />
                                            <h3 className="font-bold text-midnight">Full Payment</h3>
                                        </div>
                                        {paymentOption === 'full' && (
                                            <div className="w-4 h-4 rounded-full bg-gold" />
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 ml-9">Pay the full amount now</p>
                                </div>

                                {/* Installment Options Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* 40% Plan */}
                                    <div 
                                        onClick={() => setPaymentOption('installment40')}
                                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                                            paymentOption === 'installment40' 
                                                ? 'border-gold bg-gold/5' 
                                                : 'border-gray-100 hover:border-gray-200'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <CalendarClock className={paymentOption === 'installment40' ? 'text-gold' : 'text-gray-400'} />
                                            {paymentOption === 'installment40' && (
                                                <div className="w-4 h-4 rounded-full bg-gold" />
                                            )}
                                        </div>
                                        <h3 className="font-bold text-midnight">Standard Plan</h3>
                                        <p className="text-sm text-gray-500">Pay 40% now, 60% later</p>
                                    </div>

                                    {/* 60% Plan */}
                                    <div 
                                        onClick={() => setPaymentOption('installment60')}
                                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                                            paymentOption === 'installment60' 
                                                ? 'border-gold bg-gold/5' 
                                                : 'border-gray-100 hover:border-gray-200'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <CalendarClock className={paymentOption === 'installment60' ? 'text-gold' : 'text-gray-400'} />
                                            {paymentOption === 'installment60' && (
                                                <div className="w-4 h-4 rounded-full bg-gold" />
                                            )}
                                        </div>
                                        <h3 className="font-bold text-midnight">Premium Plan</h3>
                                        <p className="text-sm text-gray-500">Pay 60% now, 40% later</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </form>
                </div>

                {/* Right: Order Summary */}
                <div className="lg:w-[400px]">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                        <h3 className="text-lg font-bold text-midnight mb-6">Order Summary</h3>
                        
                        <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-4 items-start">
                                    <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                                        <Image 
                                            src={item.image} 
                                            alt={item.name} 
                                            fill 
                                            className="object-contain p-2"
                                        />
                                        <div className="absolute top-0 right-0 bg-gold text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-bl-lg font-bold">
                                            {item.quantity}
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-sm text-midnight truncate">{item.name}</h4>
                                        <p className="text-xs text-gray-500">{item.color} • {item.storage}</p>
                                        <p className="text-sm font-bold text-midnight mt-1">GH₵ {item.price.toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-100 pt-4 space-y-2 mb-6">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Subtotal</span>
                                <span>GH₵ {totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            
                            {paymentOption !== 'full' && (
                                <>
                                    <div className="flex justify-between text-sm text-gold font-medium pt-2 border-t border-dashed border-gray-200 mt-2">
                                        <span>
                                            Down Payment ({paymentOption === 'installment40' ? '40%' : '60%'})
                                        </span>
                                        <span>
                                            GH₵ {paymentOption === 'installment40' ? downPayment40.toLocaleString() : downPayment60.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>
                                            Remaining Balance ({paymentOption === 'installment40' ? '60%' : '40%'})
                                        </span>
                                        <span>
                                            GH₵ {(totalAmount - (paymentOption === 'installment40' ? downPayment40 : downPayment60)).toLocaleString()}
                                        </span>
                                    </div>
                                </>
                            )}

                            <div className="flex justify-between text-lg font-bold text-midnight pt-2 border-t border-gray-100 mt-2">
                                <span>Pay Now</span>
                                <span>GH₵ {amountToPay.toLocaleString()}</span>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            form="checkout-form"
                            disabled={isProcessing}
                            className="w-full btn-primary py-4 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? (
                                <span className="animate-pulse">Processing...</span>
                            ) : (
                                <>
                                    <Lock size={18} />
                                    {paymentOption !== 'full' ? 'Pay Down Payment' : 'Pay Full Amount'}
                                </>
                            )}
                        </button>

                        <div className="mt-6 space-y-3">
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                <ShieldCheck size={16} className="text-green-500 shrink-0" />
                                <span>Secure encrypted payment via Paystack</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                <Truck size={16} className="text-blue-500 shrink-0" />
                                <span>Free delivery within Accra</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
}
