'use client';

import React, { useState, useMemo } from 'react';
import { Student } from '@prisma/client';

interface HistoryClientProps {
  students: Student[];
}

export default function HistoryClient({ students }: HistoryClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState<'ALL' | 'PROFICIENCY' | 'INTRODUCTORY' | 'ATTESTATION'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'PRINTED'>('ALL');

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesType = activeType === 'ALL' || s.letterType === activeType;
      const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        s.indexNumber.toLowerCase().includes(searchLower) ||
        s.firstName.toLowerCase().includes(searchLower) ||
        s.lastName.toLowerCase().includes(searchLower) ||
        (s.otherNames && s.otherNames.toLowerCase().includes(searchLower)) ||
        s.programme.toLowerCase().includes(searchLower);
      
      return matchesType && matchesStatus && matchesSearch;
    });
  }, [students, activeType, statusFilter, searchQuery]);

  const handleDownloadCSV = () => {
    if (filteredStudents.length === 0) {
      alert('No records to download');
      return;
    }

    // Define headers
    const headers = [
      'Index Number',
      'First Name',
      'Other Names',
      'Last Name',
      'Gender',
      'Programme',
      'Letter Type',
      'Status',
      'Created At',
      'Country',
      'Addressee',
      'Purpose',
      'Completion Year',
      'Admission Year',
      'Current Level',
      'Graduation Date',
      'Certificate Number',
      'Signatory'
    ];

    // Map data to CSV rows
    const rows = filteredStudents.map(s => [
      s.indexNumber,
      s.firstName,
      s.otherNames || '',
      s.lastName,
      s.gender,
      s.programme,
      s.letterType,
      s.status,
      new Date(s.createdAt).toLocaleDateString(),
      s.country || '',
      `"${(s.addressee || '').replace(/"/g, '""')}"`, // Escape quotes
      `"${(s.purpose || '').replace(/"/g, '""')}"`,
      s.completionYear,
      s.admissionYear || '',
      s.currentLevel || '',
      s.graduationDate || '',
      s.certificateNumber || '',
      s.signatory
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create blob and download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `history_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">History & Records</h2>
          <button
            onClick={handleDownloadCSV}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm font-medium flex items-center"
          >
            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download CSV
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
             <div className="w-full sm:w-64">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PENDING' | 'PRINTED')}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="PRINTED">Printed</option>
            </select>

            <select
              value={activeType}
              onChange={(e) => setActiveType(e.target.value as 'ALL' | 'PROFICIENCY' | 'INTRODUCTORY' | 'ATTESTATION')}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="ALL">All Types</option>
              <option value="PROFICIENCY">Proficiency</option>
              <option value="INTRODUCTORY">Introductory</option>
              <option value="ATTESTATION">Attestation</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Index / Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Details
                </th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Addressee
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                    No records found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{student.indexNumber}</div>
                      <div className="text-sm text-gray-500">{student.firstName} {student.otherNames} {student.lastName}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="font-medium">{student.letterType}</div>
                      <div className="text-xs">{student.programme}</div>
                      {student.country && (
                        <div className="text-xs text-indigo-600 mt-1">{student.country}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        student.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate" title={student.addressee}>
                      {student.addressee}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-gray-500">
          Showing {filteredStudents.length} of {students.length} records
        </div>
      </div>
    </div>
  );
}
