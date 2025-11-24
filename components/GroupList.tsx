// src/components/GroupList.tsx
import React from 'react';
import { DuplicateGroup } from '@/types';
import { Users, FileCode, ArrowRight, CheckCircle } from 'lucide-react';

interface GroupListProps {
  groups: DuplicateGroup[];
  onCompare: (group: DuplicateGroup) => void; // Callback saat tombol 'Bandingkan' diklik
}

export default function GroupList({ groups, onCompare }: GroupListProps) {
  
  // Jika tidak ada duplikasi sama sekali
  if (groups.length === 0) {
    return (
      <div className="text-center p-12 bg-green-50 rounded-xl border border-green-200">
        <div className="inline-flex p-4 bg-green-100 rounded-full text-green-600 mb-4">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Bersih! Tidak Ada Duplikasi</h3>
        <p className="text-green-700">Semua file yang diupload memiliki konten kode yang unik.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Users className="w-6 h-6 text-red-500" />
        Ditemukan {groups.length} Kelompok Duplikat
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, index) => (
          <div 
            key={group.hash} 
            className="bg-white rounded-xl border border-red-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
          >
            {/* Header Card */}
            <div className="bg-red-50 p-4 border-b border-red-100 flex justify-between items-center">
              <span className="font-bold text-red-700">Kelompok #{index + 1}</span>
              <span className="text-xs font-medium bg-red-200 text-red-800 px-2 py-1 rounded-full">
                {group.files.length} File
              </span>
            </div>

            {/* Daftar Nama File */}
            <div className="p-4 flex-grow">
              <ul className="space-y-2">
                {group.files.slice(0, 5).map((file) => (
                  <li key={file.id} className="flex items-center gap-2 text-sm text-gray-600">
                    <FileCode className="w-4 h-4 text-gray-400" />
                    <span className="truncate font-medium">{file.name}</span>
                  </li>
                ))}
                {/* Jika file lebih dari 5, beri indikator */}
                {group.files.length > 5 && (
                  <li className="text-xs text-gray-400 pl-6 italic">
                    ...dan {group.files.length - 5} file lainnya
                  </li>
                )}
              </ul>
            </div>

            {/* Footer / Action Button */}
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <button
                onClick={() => onCompare(group)}
                className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors text-sm font-medium group"
              >
                Lihat Perbandingan
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}