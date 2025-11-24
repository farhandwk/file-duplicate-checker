// src/types/index.ts

// Representasi satu file yang diupload
export interface FileData {
  id: string;           // ID unik
  name: string;         // Nama file (misal: andi.py)
  originalContent: string; // Isi asli file
  normalizedContent: string; // Isi setelah dibersihkan (tanpa spasi/komen)
  hash: string;         // Sidik jari dari normalizedContent
}

// Representasi satu kelompok duplikat
export interface DuplicateGroup {
  hash: string;         // Hash penyebab duplikasi
  files: FileData[];    // Daftar file yang memiliki hash sama
}

// Hasil Analisis Keseluruhan
export interface AnalysisResult {
  totalFiles: number;
  uniqueFilesCount: number;
  duplicateGroups: DuplicateGroup[];
}