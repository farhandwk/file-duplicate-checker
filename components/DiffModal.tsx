'use client';

import React, { useState, useMemo } from 'react';
import { DuplicateGroup } from '@/types';
import { X, ArrowRightLeft, FileText, Info, Percent } from 'lucide-react';
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued';

interface DiffModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: DuplicateGroup | null;
}

/**
 * UTILITY: Menghitung persentase kemiripan teks (Dice Coefficient)
 * Membandingkan kata per kata antar dua file.
 */
const calculateSimilarity = (text1: string, text2: string): number => {
  // 1. Bersihkan teks dan pecah menjadi array kata
  const clean = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/);
  const tokens1 = clean(text1);
  const tokens2 = clean(text2);

  // 2. Buat Set bigram (pasangan kata) atau unigram (kata tunggal)
  // Di sini kita pakai unigram (kata) agar lebih cepat
  const set1 = new Set(tokens1);
  const set2 = new Set(tokens2);

  // 3. Hitung irisan (kata yang sama muncul di kedua file)
  let intersection = 0;
  set1.forEach(token => {
    if (set2.has(token)) intersection++;
  });

  // 4. Rumus Dice Coefficient: (2 * irisan) / (total elemen A + total elemen B)
  const totalElements = set1.size + set2.size;
  if (totalElements === 0) return 100; // Jika file kosong dianggap sama

  const score = (2 * intersection) / totalElements;
  return Math.round(score * 100);
};

export default function DiffModal({ isOpen, onClose, group }: DiffModalProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(1);

  // Hitung similarity setiap kali file atau pilihan berubah
  const similarityScore = useMemo(() => {
    if (!group) return 0;
    const baseContent = group.files[0].originalContent;
    const compareContent = group.files[selectedIndex]?.originalContent || group.files[1]?.originalContent;
    
    if (!baseContent || !compareContent) return 0;

    return calculateSimilarity(baseContent, compareContent);
  }, [group, selectedIndex]);

  // Fungsi untuk menentukan warna badge berdasarkan skor
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-red-100 text-red-700 border-red-200'; // Sangat Mirip
    if (score >= 70) return 'bg-orange-100 text-orange-700 border-orange-200'; // Mirip
    return 'bg-yellow-100 text-yellow-700 border-yellow-200'; // Modifikasi Banyak
  };

  if (!isOpen || !group) return null;

  const baseFile = group.files[0];
  const compareFile = group.files[selectedIndex] || group.files[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-7xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* --- HEADER --- */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white shadow-sm z-10">
          
          {/* SISI KIRI: File & Skor */}
          <div className="flex items-center gap-6 flex-1">
            {/* File Acuan */}
            <div className="flex flex-col min-w-[180px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">File Acuan (Kiri)</span>
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded-md border border-gray-200">
                <FileText className="w-4 h-4 text-blue-500" />
                <span className="truncate max-w-[140px]">{baseFile.name}</span>
              </div>
            </div>

            {/* BADGE SKOR PERSENTASE (BARU) */}
            <div className="flex flex-col items-center px-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Tingkat Kemiripan</span>
              <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border font-bold text-lg ${getScoreColor(similarityScore)}`}>
                <Percent className="w-4 h-4" />
                {similarityScore}%
              </div>
            </div>

            {/* File Banding */}
            <div className="flex flex-col min-w-[180px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">File Banding (Kanan)</span>
              <div className="relative">
                <select 
                  className="block w-full pl-3 pr-10 py-1.5 text-sm border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md border bg-white font-medium text-gray-700 shadow-sm cursor-pointer hover:border-gray-400 transition-colors"
                  value={selectedIndex}
                  onChange={(e) => setSelectedIndex(Number(e.target.value))}
                >
                  {group.files.map((file, idx) => (
                    idx !== 0 && (
                      <option key={file.id} value={idx}>
                        {file.name}
                      </option>
                    )
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 ml-4 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* --- BODY: DIFF VIEWER --- */}
        <div className="flex-grow overflow-y-auto bg-white relative">
            <ReactDiffViewer 
              oldValue={baseFile.originalContent} 
              newValue={compareFile.originalContent} 
              splitView={true}
              compareMethod={DiffMethod.WORDS}
              styles={{
                variables: {
                  light: {
                    diffViewerBackground: '#ffffff',
                    removedBackground: '#ffebe9',
                    addedBackground: '#e6ffec',
                    codeFoldGutterBackground: '#f9fafb',
                    wordRemovedBackground: '#ffc0c0',
                    wordAddedBackground: '#acf2bd',
                  }
                },
                contentText: {
                    fontSize: '13px',
                    lineHeight: '1.6',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
                },
                lineNumber: {
                    color: '#9ca3af',
                }
              }}
            />
        </div>

        {/* --- FOOTER: LEGEND --- */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Info className="w-4 h-4 text-blue-500" />
            <span>Skor tinggi {`(>90%)`} menandakan copy-paste langsung. Skor rendah tapi duplikat menandakan modifikasi variabel.</span>
          </div>

          <div className="flex items-center gap-6 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Legenda:</span>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#ffebe9] border border-[#ffc0c0]"></span>
              <span className="text-gray-700 font-medium">Beda di Kiri</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#e6ffec] border border-[#acf2bd]"></span>
              <span className="text-gray-700 font-medium">Beda di Kanan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-white border border-gray-300"></span>
              <span className="text-gray-900 font-bold">Sama (Duplikat)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}