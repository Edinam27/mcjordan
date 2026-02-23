'use server';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getFeaturedProducts() {
  try {
    const products = await prisma.product.findMany({
      take: 8,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        images: true,
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
