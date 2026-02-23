'use server';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CartItem {
  id: string; // Product ID
  quantity: number;
  price: number;
}

interface OrderData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  paymentType: 'FULL' | 'INSTALLMENT_40' | 'INSTALLMENT_60';
  initialPayment: number;
}

export async function createOrder(data: OrderData) {
  try {
    // 1. Create the order with items
    const order = await prisma.order.create({
      data: {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        address: data.address,
        amount: data.totalAmount, // Total value of the order
        paymentType: data.paymentType,
        initialPayment: data.initialPayment,
        remainingBalance: data.totalAmount - data.initialPayment,
        status: 'PENDING',
        items: {
          create: data.items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error('Error creating order:', error);
    return { success: false, message: 'Failed to create order' };
  }
}
