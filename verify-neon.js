const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    const productCount = await prisma.product.count();
    const imageCount = await prisma.productImage.count();
    const orderCount = await prisma.order.count();
    const adminCount = await prisma.admin.count();
    const appCount = await prisma.installmentApplication.count();
    
    console.log('\n✅ DATA VERIFICATION - NEON DATABASE');
    console.log('=====================================');
    console.log('Total Products:', productCount);
    console.log('Total Product Images:', imageCount);
    console.log('Total Orders:', orderCount);
    console.log('Total Admins:', adminCount);
    console.log('Total Installment Applications:', appCount);
    console.log('=====================================\n');
    
    if (productCount > 0) {
      const sample = await prisma.product.findFirst();
      console.log('Sample Product:');
      console.log(JSON.stringify(sample, null, 2));
    }
    
    await prisma.$disconnect();
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
