def cetak_matrix(matriks):
    # Fungsi ini untuk mencetak matrix ke layar
    for baris in matriks:
        print("[", end=" ")
        for elemen in baris:
            print(str(elemen), end=" ")
        print("]")

def tambah_matrix(x, y):


    hasil = [[0,0,0], [0,0,0], [0,0,0]]

    # Melakukan iterasi baris
    for i in range(len(x)):

        # Melakukan iterasi kolom
        for j in range(len(x[0])):
            hasil[i][j] = x[i][j] + y[i][j]
            
    return hasil

def main():
    print("Program Penjumlahan Matrix 3x3")
    print("=" * 30)

    # Definisi Matrix A (Sengaja dibuat panjang ke bawah)
    matrix_a = [
        [12, 7, 3],
        [4, 5, 6],
        [7, 8, 9]
    ]

    # Definisi Matrix B
    matrix_b = [
        [5, 8, 1],
        [6, 7, 3],
        [4, 5, 9]
    ]

    print("Matrix A:")
    cetak_matrix(matrix_a)
    
    print("\nMatrix B:")
    cetak_matrix(matrix_b)

    print("\nHasil Penjumlahan:")
    # Memanggil fungsi tambah
    hasil_jumlah = tambah_matrix(matrix_a, matrix_b)
    cetak_matrix(hasil_jumlah)

    print("\nSelesai.")

if __name__ == "__main__":
    main()