def para_ustu(tutar):
    banknotlar = [200, 100, 50, 20, 10, 5]
    verilen = []
    for b in banknotlar:              # büyükten küçüğe dolaş
        while tutar >= b:             # bu banknot sığdıkça ver
            verilen.append(b)
            tutar = tutar - b
    return verilen

print(para_ustu(385))
