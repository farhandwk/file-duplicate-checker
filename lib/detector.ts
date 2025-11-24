// src/lib/detector.ts
import CryptoJS from 'crypto-js';
import { FileData, AnalysisResult, DuplicateGroup } from '@/types';

/**
 * UTILITY: Ekstrak kode Python bersih dari format JSON .ipynb
 */
const extractCodeFromIpynb = (jsonString: string): string => {
  try {
    const notebook = JSON.parse(jsonString);
    const cells = notebook.cells || [];
    
    // Ambil hanya cell tipe 'code', abaikan 'markdown' atau 'raw'
    const codeCells = cells.filter((cell: any) => cell.cell_type === 'code');
    
    // Gabungkan isi source code
    // Array source di ipynb kadang terpecah per baris, jadi kita join dulu
    const extractedCode = codeCells.map((cell: any) => {
      if (Array.isArray(cell.source)) {
        return cell.source.join('');
      }
      return cell.source || '';
    });

    return extractedCode.join('\n');
  } catch (e) {
    console.error("Gagal parsing IPYNB", e);
    return ""; // Kembalikan string kosong jika file rusak
  }
};

/**
 * 1. FUNGSI NORMALISASI
 * Membersihkan kode agar "kecurangan kecil" tetap terdeteksi.
 */
const normalizeCode = (code: string): string => {
  return code
    .toLowerCase()
    .replace(/#.*/g, '') // Hapus komentar
    .replace(/\s+/g, ''); // Hapus whitespace
};

/**
 * 2. FUNGSI ANALISIS UTAMA
 */
export const analyzeFiles = async (files: File[]): Promise<AnalysisResult> => {
  const processedFiles: FileData[] = [];

  for (const file of files) {
    const rawText = await file.text();
    let cleanCodeToCheck = rawText;

    // DETEKSI JENIS FILE
    if (file.name.endsWith('.ipynb')) {
      // Jika Jupyter Notebook, ekstrak dulu kodenya
      cleanCodeToCheck = extractCodeFromIpynb(rawText);
    } 
    // Jika .py, gunakan rawText apa adanya

    // Normalisasi (Hilangkan spasi/komentar)
    const normalized = normalizeCode(cleanCodeToCheck);
    
    // Buat Hash
    const hash = CryptoJS.SHA256(normalized).toString();

    processedFiles.push({
      id: crypto.randomUUID(),
      name: file.name,
      // PENTING: Untuk 'originalContent', kita simpan cleanCodeToCheck 
      // agar saat di-diff yang muncul adalah KODE-nya, bukan JSON mentah notebooknya.
      originalContent: cleanCodeToCheck, 
      normalizedContent: normalized,
      hash: hash,
    });
  }

  // --- Grouping Logic (Sama seperti sebelumnya) ---
  const groups: Record<string, FileData[]> = {};

  processedFiles.forEach((file) => {
    // Abaikan file kosong (misal notebook yang isinya cuma markdown)
    if (!file.normalizedContent) return; 

    if (!groups[file.hash]) {
      groups[file.hash] = [];
    }
    groups[file.hash].push(file);
  });

  const duplicateGroups: DuplicateGroup[] = [];
  let uniqueCount = 0;

  Object.values(groups).forEach((groupFiles) => {
    if (groupFiles.length > 1) {
      duplicateGroups.push({
        hash: groupFiles[0].hash,
        files: groupFiles,
      });
    } else {
      uniqueCount++;
    }
  });

  duplicateGroups.sort((a, b) => b.files.length - a.files.length);

  return {
    totalFiles: files.length,
    uniqueFilesCount: uniqueCount,
    duplicateGroups,
  };
};