// src/app/page.tsx
'use client';

import { useState } from 'react';
import FileUploader from '@/components/FileUploader';
import GroupList from '@/components/GroupList';
import DiffModal from '@/components/DiffModal';
import { analyzeFiles } from '@/lib/detector';
import { AnalysisResult, DuplicateGroup } from '@/types';
import { 
  Loader2, 
  RefreshCw, 
  Download, 
  Info, 
  ShieldCheck, 
  FileCode, 
  Zap, 
  BookOpen 
} from 'lucide-react';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  // State untuk Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<DuplicateGroup | null>(null);

  // --- GANTI LINK INI DENGAN LINK GOOGLE DRIVE KAMU ---
  const DUMMY_FILES_LINK = "https://drive.google.com/drive/folders/1cTKcg3tH05rj9Q02uY0dSZiY2-LTbxA6?usp=sharing";

  const handleFilesSelected = async (files: File[]) => {
    setIsAnalyzing(true);
    // Simulasi loading agar UX lebih halus
    setTimeout(async () => {
      try {
        const analysis = await analyzeFiles(files);
        setResult(analysis);
      } catch (error) {
        console.error("Gagal menganalisis file:", error);
        alert("Terjadi kesalahan saat memproses file.");
      } finally {
        setIsAnalyzing(false);
      }
    }, 800);
  };

  const handleReset = () => {
    setResult(null);
    setSelectedGroup(null);
  };

  const openComparison = (group: DuplicateGroup) => {
    setSelectedGroup(group);
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- SECTION 1: HEADER & DOWNLOAD --- */}
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Cek Duplikasi <span className="text-blue-600">Python File</span>
            </h1>
            <p className="text-lg font-medium text-slate-500">
              By Farhan Dwiki Ardhani
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto text-slate-600 leading-relaxed">
            <p>
              Upload tugas mahasiswa (file .py atau .ipynb). Sistem akan mendeteksi kemiripan logika, 
              mengabaikan spasi, enter, dan komentar yang diubah.
            </p>
          </div>

          {/* Tombol Download Dummy */}
          <div className="flex justify-center">
            <a 
              href={DUMMY_FILES_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-full text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              Download File Dummy (Tester)
            </a>
          </div>
        </div>

        {/* --- SECTION 2: APLIKASI UTAMA --- */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 min-h-[300px] relative overflow-hidden">
          
          {/* Background decorative (opsional) */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

          {/* State: LOADING */}
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-20 animate-pulse">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <p className="text-slate-500 font-medium">Sedang membedah kode mahasiswa...</p>
            </div>
          )}

          {/* State: INPUT FILE */}
          {!isAnalyzing && !result && (
            <FileUploader onFilesSelected={handleFilesSelected} isLoading={isAnalyzing} />
          )}

          {/* State: HASIL ANALISIS */}
          {!isAnalyzing && result && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              {/* Statistik Ringkas */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 p-5 rounded-2xl text-center border border-blue-100">
                  <div className="text-3xl font-bold text-blue-700">{result.totalFiles}</div>
                  <div className="text-xs text-blue-600 font-bold uppercase tracking-wider mt-1">Total File</div>
                </div>
                <div className="bg-green-50 p-5 rounded-2xl text-center border border-green-100">
                  <div className="text-3xl font-bold text-green-700">{result.uniqueFilesCount}</div>
                  <div className="text-xs text-green-600 font-bold uppercase tracking-wider mt-1">File Unik</div>
                </div>
                <div className="bg-red-50 p-5 rounded-2xl text-center border border-red-100 col-span-2 md:col-span-1">
                  <div className="text-3xl font-bold text-red-700">{result.duplicateGroups.length}</div>
                  <div className="text-xs text-red-600 font-bold uppercase tracking-wider mt-1">Kelompok Plagiat</div>
                </div>
              </div>

              <GroupList groups={result.duplicateGroups} onCompare={openComparison} />

              <div className="flex justify-center pt-8 border-t border-slate-100">
                <button 
                  onClick={handleReset}
                  className="flex items-center gap-2 px-6 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors font-medium"
                >
                  <RefreshCw className="w-4 h-4" />
                  Cek Folder Lain
                </button>
              </div>
            </div>
          )}
        </div>

        {/* --- SECTION 3: PANDUAN & INFORMASI LENGKAP --- */}
        {/* Hanya tampilkan jika sedang tidak melihat hasil agar tidak penuh */}
        {!result && (
          <div className="grid md:grid-cols-2 gap-8 pt-8 animate-in fade-in duration-700">
            
            {/* Kolom Kiri: Cara Pakai */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Panduan Penggunaan
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Siapkan File</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Kumpulkan semua file tugas mahasiswa dalam satu folder. Format yang didukung adalah <strong>.py</strong> (Python Script) dan <strong>.ipynb</strong> (Jupyter Notebook).</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Upload / Drag & Drop</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Tarik folder atau pilih semua file sekaligus ke area kotak upload di atas.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Analisis Hasil</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Sistem akan mengelompokkan file yang identik. Klik tombol <strong>"Lihat Perbandingan"</strong> untuk melihat bukti duplikasi dan persentase kemiripannya.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Informasi Teknis */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Informasi Penting
              </h3>
              <div className="grid gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex gap-3">
                  <ShieldCheck className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Privasi Terjamin (Client-Side)</h4>
                    <p className="text-xs text-slate-500 mt-1">File diproses 100% di browser Anda. Kode mahasiswa tidak pernah diunggah ke server manapun.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex gap-3">
                  <Zap className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Deteksi Cerdas</h4>
                    <p className="text-xs text-slate-500 mt-1">Sistem melakukan <em>Normalisasi Kode</em>. Mengubah nama variabel, menghapus komentar, atau menambah spasi <strong>tetap akan terdeteksi</strong> sebagai duplikat.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex gap-3">
                  <FileCode className="w-6 h-6 text-purple-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Support Multi-Format</h4>
                    <p className="text-xs text-slate-500 mt-1">Bisa membandingkan <strong>.ipynb</strong> vs <strong>.py</strong> secara langsung. Sistem otomatis mengekstrak kode dari Notebook.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* MODAL POPUP */}
      <DiffModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        group={selectedGroup} 
      />
    </main>
  );
}