import React from 'react';
import { prisma } from '@/lib/db';
import OfficerNavbar from '@/components/OfficerNavbar';
import HistoryClient from '@/components/HistoryClient';

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  // Fetch all students, sorted by most recent
  const students = await prisma.student.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <OfficerNavbar />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <HistoryClient students={students} />
        </div>
      </main>
    </div>
  );
}
