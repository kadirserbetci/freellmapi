from collections import deque
yigin = []                 # yığın (LIFO)
yigin.append("fatura1")    # push
yigin.append("fatura2")
yigin.append("fatura3")
print(yigin.pop())         # pop: en son eklenen çıkar

kuyruk = deque()           # kuyruk (FIFO)
kuyruk.append("Ali")       # enqueue
kuyruk.append("Ayşe")
kuyruk.append("Can")
print(kuyruk.popleft())    # dequeue: ilk gelen çıkar
