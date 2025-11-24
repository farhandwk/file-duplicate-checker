class Produk:
    def __init__(self, nama, harga, stok):
        self.nama = nama
        self.harga = harga
        self.stok = stok

    def hitung_aset(self):
        # Mengembalikan nilai total aset per item
        return self.harga * self.stok

    def info(self):
        print(f"Barang: {self.nama}, Harga: Rp{self.harga}, Stok: {self.stok}")

# List Global
inventory = []

def tambah_data():
    # Menambahkan data dummy
    inventory.append(Produk("Laptop", 5000000, 10))
    inventory.append(Produk("Mouse", 50000, 50))
    inventory.append(Produk("Keyboard", 150000, 20))
    inventory.append(Produk("Monitor", 1200000, 15))

def cetak_laporan():
    total_aset = 0
    
    print("DATA GUDANG ELEKTRONIK")
    print("======================")
    
    for item in inventory:
        item.info()
        aset_item = item.hitung_aset()
        total_aset += aset_item
        
    print("======================")
    print(f"Total Nilai Aset: Rp{total_aset}")

if __name__ == "__main__":
    tambah_data()
    
    cetak_laporan()
    # Program selesai