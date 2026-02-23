import React from 'react';
import { prisma } from '@/lib/db';
import OfficerDashboard from '@/components/OfficerDashboard';
import OfficerNavbar from '@/components/OfficerNavbar';

// Although middleware protects this, good to double check or get user info if needed
// But middleware ensures token presence.

export const dynamic = 'force-dynamic';

export default async function OfficerPage() {
  // Fetch pending students
  const students = await prisma.student.findMany({
    where: {
      status: 'PENDING',
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <OfficerNavbar />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <OfficerDashboard students={students} />
        </div>
      </main>
    </div>
  );
}
