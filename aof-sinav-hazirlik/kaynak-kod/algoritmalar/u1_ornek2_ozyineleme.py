def faktoriyel(n):
    if n == 0:                        # durma koşulu
        return 1
    return n * faktoriyel(n - 1)      # kendini daha küçük n ile çağırır

print(faktoriyel(4))
