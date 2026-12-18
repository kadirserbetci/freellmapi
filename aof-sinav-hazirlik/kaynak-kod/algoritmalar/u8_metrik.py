# 100 kombiden "arızalanacak" tahmini
DP, YP, YN, DN = 30, 10, 5, 55    # doğru pozitif, yanlış pozitif, yanlış negatif, doğru negatif
dogruluk   = (DP + DN) / (DP + YP + YN + DN)
kesinlik   = DP / (DP + YP)
duyarlilik = DP / (DP + YN)
print("doğruluk:", dogruluk)
print("kesinlik:", kesinlik)
print("duyarlılık:", round(duyarlilik, 2))
