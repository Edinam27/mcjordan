import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Clear existing data
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();

  // Read CSV
  const csvPath = path.join(process.cwd(), 'iPhone prices.csv');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const lines = csvContent.split('\n').filter(line => line.trim() !== '');
  
  // Skip header if exists (assuming first line might be header or data)
  // Based on previous turn, the CSV starts with data?
  // Let's assume no header or check first line.
  // The first line in previous turn was "17,128,..." which is data.
  // But usually CSVs have headers.
  // I'll check if first line contains "Model" or "Storage".
  
  let dataLines = lines;
  if (lines[0].toLowerCase().includes('model')) {
    dataLines = lines.slice(1);
  }

  // Get images
  const imagesDir = path.join(process.cwd(), 'public', 'iphone images');
  const imageFiles = fs.readdirSync(imagesDir);

  for (const line of dataLines) {
    const [model, storage, priceFull, priceDown40, weekly40, monthly40, priceDown60, weekly60, monthly60] = line.split(',');

    if (!model || !storage) continue;

    // Normalize model name for matching images
    // CSV: "17 Pro" -> Image: "iphone 17 pro"
    const normalizedModel = `iphone ${model.toLowerCase().trim()}`;
    
    // Find matching images
    // Image format: "iphone 17 (black).webp"
    const modelImages = imageFiles.filter(file => {
      const lowerFile = file.toLowerCase();
      // Check if file starts with model name
      // e.g. "iphone 17 pro (black)" starts with "iphone 17 pro"
      // But "iphone 17 (black)" also starts with "iphone 17"
      // We need exact match on model part.
      // Regex: ^iphone 17 pro\s*\(
      
      // Simple check: file starts with normalizedModel AND (next char is '(' or space or end)
      // Actually, filenames are like "iphone 17 (black).webp"
      // So we can split by '(' to get model part.
      const fileModelPart = lowerFile.split('(')[0].trim();
      
      // Also handle "iphone 17 pro.jpg" (no color)
      const fileModelPartNoExt = fileModelPart.replace(/\.[^/.]+$/, "");
      
      return fileModelPartNoExt === normalizedModel || fileModelPart === normalizedModel;
    });

    // Group images by color
    const colorMap = new Map(); // color -> imageUrl
    
    if (modelImages.length === 0) {
        // Fallback or generic image
        console.warn(`No images found for ${model} (normalized: ${normalizedModel})`);
    } else {
        modelImages.forEach(file => {
            // Extract color from "iphone 17 (black).webp" -> "black"
            const match = file.match(/\((.*?)\)/);
            const color = match ? match[1] : 'Standard';
            colorMap.set(color.toLowerCase(), `/iphone images/${file}`);
        });
    }

    // If no colors found, create at least one variant
    if (colorMap.size === 0) {
        colorMap.set('standard', null);
    }

    // Create product variants for each color
    for (const [color, imageUrl] of colorMap.entries()) {
        const displayColor = color.charAt(0).toUpperCase() + color.slice(1);
        
        // Create "New" condition
        await prisma.product.create({
            data: {
                name: `iPhone ${model} ${storage}GB - ${displayColor}`,
                model: `iPhone ${model}`,
                storage: `${storage}GB`,
                color: displayColor,
                condition: 'New',
                priceFull: parseFloat(priceFull),
                priceDown40: parseFloat(priceDown40),
                priceWeekly40: parseFloat(weekly40),
                priceMonthly40: parseFloat(monthly40),
                priceDown60: parseFloat(priceDown60),
                priceWeekly60: parseFloat(weekly60),
                priceMonthly60: parseFloat(monthly60),
                stock: 10,
                images: imageUrl ? {
                    create: [{ url: imageUrl }]
                } : undefined
            }
        });

        // Create "Pristine" condition (slightly cheaper? or same price for now as per CSV?)
        // CSV prices seem to be for one condition. Let's assume New.
        // I'll skip Pristine for now to avoid duplicates or use same price.
        // Or maybe reduce price by 10%?
        // Let's just create New for now to match CSV.
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
