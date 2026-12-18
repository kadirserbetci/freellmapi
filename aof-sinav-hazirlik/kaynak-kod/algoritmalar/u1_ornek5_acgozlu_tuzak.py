def acgozlu(tutar, birimler):
    verilen = []
    for b in birimler:
        while tutar >= b:
            verilen.append(b)
            tutar -= b
    return verilen

print(acgozlu(6, [4, 3, 1]))
