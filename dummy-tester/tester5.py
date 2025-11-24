# List dictionary data mahasiswa
# Format: Nama dan Nilai ujian
data_mahasiswa = [
    {"nama": "Andi", "nilai": 85},
    {"nama": "Budi", "nilai": 60},
    {"nama": "Caca", "nilai": 95},
    {"nama": "Deni", "nilai": 75},
    {"nama": "Euis", "nilai": 40}
]

def hitung_rata_rata(data):
    # Inisialisasi variabel total
    total = 0
    jumlah_siswa = len(data)
    
    # Cek pembagian nol
    if jumlah_siswa == 0:
        return 0
        
    # Loop untuk menjumlahkan nilai
    for siswa in data:
        total += siswa["nilai"]
        
    return total / jumlah_siswa

def tentukan_status(nilai):
    # KKM adalah 75
    if nilai >= 75:
        return "LULUS"
    else:
        return "TIDAK LULUS"

print("--- LAPORAN NILAI KELAS ---")

# Proses perhitungan utama
rata_rata = hitung_rata_rata(data_mahasiswa)
print(f"Rata-rata Kelas: {rata_rata}")
print("-" * 30)

lulus_count = 0
gagal_count = 0

for mhs in data_mahasiswa:
    status = tentukan_status(mhs["nilai"])
    
    # Hitung statistik kelulusan
    if status == "LULUS":
        lulus_count += 1
    else:
        gagal_count += 1
        
    print(f"Nama: {mhs['nama']} | Nilai: {mhs['nilai']} | Status: {status}")

print("-" * 30)
print(f"Total Lulus: {lulus_count}")
print(f"Total Gagal: {gagal_count}")