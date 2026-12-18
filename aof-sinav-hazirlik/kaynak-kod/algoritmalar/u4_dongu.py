stok = [5, 0, 3, 0, 8]          # 5 parçanın stok adedi
for i in range(len(stok)):
    if stok[i] == 0:
        print(i, "numaralı parça bitti")
        continue                # bu turu atla, sıradakine geç
    if stok[i] > 6:
        print(i, "numarada fazla stok, döngü bitti")
        break                   # döngüden tamamen çık
    print(i, "numara:", stok[i], "adet")
