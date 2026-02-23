'use server';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getProductById(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        images: true,
      },
    });
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function getAllProducts(filters?: { series?: string; search?: string }) {
  try {
    const where: any = {};

    if (filters?.series) {
      // Assuming 'model' contains the series number (e.g., "iPhone 13")
      // If series is "13", we match "iPhone 13"
      where.model = {
        contains: filters.series, 
      };
    }

    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search } }, // SQLite is case-insensitive by default for LIKE usually, but Prisma might need mode: 'insensitive' if using Postgres. For SQLite it's fine.
        { model: { contains: filters.search } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { images: true },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Fetch one representative product per unique "model" (e.g. iPhone 13)
export async function getUniqueModels() {
  try {
    // 1. Get all products with images
    const allProducts = await prisma.product.findMany({
        where: {
            condition: 'Pristine' // Prefer showing Pristine items on home
        },
        include: { images: true },
        orderBy: { priceFull: 'asc' }
    });

    // 2. Group by `model` field in memory (since SQLite distinct/groupBy is limited in Prisma)
    const uniqueMap = new Map();
    
    for (const p of allProducts) {
        if (!uniqueMap.has(p.model)) {
            uniqueMap.set(p.model, p);
        }
    }

    return Array.from(uniqueMap.values());
  } catch (error) {
    console.error("Error fetching unique models:", error);
    return [];
  }
}

// Fetch all variants (siblings) of a product based on its model name
export async function getProductVariants(modelName: string) {
    try {
        const variants = await prisma.product.findMany({
            where: { model: modelName },
            select: {
                id: true,
                color: true,
                storage: true,
                condition: true,
                priceFull: true
            },
            orderBy: { priceFull: 'asc' }
        });
        return variants;
    } catch (error) {
        console.error("Error fetching variants:", error);
        return [];
    }
}
