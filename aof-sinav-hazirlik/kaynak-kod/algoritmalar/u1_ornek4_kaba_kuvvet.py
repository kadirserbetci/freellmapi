stok = ["conta", "pompa", "fan", "elektrot", "sensör"]
aranan = "elektrot"
for sira, parca in enumerate(stok):   # tek tek hepsine bak
    if parca == aranan:
        print(aranan, "bulundu, raf no:", sira)
        break
