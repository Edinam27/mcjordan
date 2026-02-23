'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LogoutButton from './LogoutButton';

export default function OfficerNavbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700';
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center mr-8">
              <h1 className="text-xl font-bold text-gray-800">Officer Portal</h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                href="/officer"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/officer')}`}
              >
                Dashboard
              </Link>
              <Link
                href="/officer/history"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/officer/history')}`}
              >
                History
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-500 text-sm">Logged in as Officer</span>
            <LogoutButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
