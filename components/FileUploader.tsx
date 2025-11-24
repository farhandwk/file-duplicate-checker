// src/components/FileUploader.tsx
'use client'; // Wajib karena menggunakan interaksi browser (drag & drop)

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileCode, AlertCircle } from 'lucide-react';

interface FileUploaderProps {
  onFilesSelected: (files: File[]) => void; // Fungsi untuk mengirim file ke parent
  isLoading: boolean; // Status loading agar user tidak spam upload
}

export default function FileUploader({ onFilesSelected, isLoading }: FileUploaderProps) {
  
  // Logika saat file dilepas (dropped)
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFilesSelected(acceptedFiles);
    }
  }, [onFilesSelected]);

  // Konfigurasi Dropzone
  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'text/x-python': ['.py'],
      'text/plain': ['.py'],
      'application/x-python-code': ['.py'],
      // TAMBAHAN BARU DI SINI:
      'application/json': ['.ipynb'], 
      'application/x-ipynb+json': ['.ipynb'] 
    },
    disabled: isLoading,
  });

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div
        {...getRootProps()}
        className={`
          relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-xl transition-all cursor-pointer
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50 ring-4 ring-blue-100' 
            : 'border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'}
          ${isLoading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        {/* Ikon Utama */}
        <div className={`p-4 mb-4 rounded-full ${isDragActive ? 'bg-blue-100' : 'bg-gray-100'}`}>
          <UploadCloud className={`w-10 h-10 ${isDragActive ? 'text-blue-600' : 'text-gray-500'}`} />
        </div>

        {/* Teks Instruksi */}
        {isDragActive ? (
          <p className="text-lg font-semibold text-blue-600">Lepaskan file di sini...</p>
        ) : (
          <div className="text-center space-y-2">
            <p className="text-lg font-semibold text-gray-700">
              Drag & Drop file Python (.py) atau Notebook (.ipynb)
            </p>
            <p className="text-sm text-gray-500">
              atau klik untuk memilih file dari folder
            </p>
          </div>
        )}
      </div>

      {/* Pesan Error jika user upload file selain .py */}
      {fileRejections.length > 0 && (
        <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>Hanya file <strong>.py</strong> dan <strong>.ipynb</strong> yang diperbolehkan.</span>
        </div>
      )}
    </div>
  );
}