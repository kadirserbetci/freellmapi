def kabarcik(dizi):
    n = len(dizi)
    for tur in range(n - 1):
        for j in range(n - 1 - tur):
            if dizi[j] > dizi[j + 1]:                  # komşular ters sıradaysa
                dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]  # yer değiştir
        print("tur", tur + 1, ":", dizi)
    return dizi

def ikili_arama(dizi, aranan):
    alt, ust = 0, len(dizi) - 1
    while alt <= ust:
        orta = (alt + ust) // 2
        print("bakılan:", dizi[orta])
        if dizi[orta] == aranan:
            return orta
        elif dizi[orta] < aranan:
            alt = orta + 1      # sağ yarıya geç
        else:
            ust = orta - 1      # sol yarıya geç
    return -1

fiyat = kabarcik([40, 10, 30, 20])
print("konum:", ikili_arama(fiyat, 30))
