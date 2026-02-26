import { PrismaClient } from '@prisma/client';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

async function getStats() {
    const productCount = await prisma.product.count();
    const applicationCount = await prisma.installmentApplication.count();
    // In a real app, we'd calculate revenue from completed orders
    const pendingRevenue = 0; 
    
    return {
        productCount,
        applicationCount,
        pendingRevenue
    };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-1">Total Products</div>
          <div className="text-3xl font-bold text-midnight">{stats.productCount}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-1">Installment Applications</div>
          <div className="text-3xl font-bold text-midnight">{stats.applicationCount}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-1">Pending Revenue</div>
          <div className="text-3xl font-bold text-midnight">GH₵ {stats.pendingRevenue.toLocaleString()}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
        <p className="text-gray-500">No recent activity found.</p>
      </div>
    </div>
  );
}
