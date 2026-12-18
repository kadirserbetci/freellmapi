import sys, subprocess, glob, os, shutil
from PIL import Image
pdf=sys.argv[1]; d='/tmp/claude-0/s/381483803598/scratchpad/kontrol_png'
shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
subprocess.run(['pdftoppm','-r','25','-png',pdf,d+'/s'],check=True)
az=[]
for f in sorted(glob.glob(d+'/s-*.png')):
    im=Image.open(f).convert('L'); w,h=im.size
    dark=sum(1 for v in im.tobytes() if v<200)/(w*h)
    if dark<0.02: az.append(os.path.basename(f)[2:-4])
print('az dolu sayfalar:', az)
fonts=subprocess.run(['pdffonts',pdf],capture_output=True,text=True).stdout
print('gömülmemiş font:', [l for l in fonts.splitlines()[2:] if ' no ' in l.split('Identity')[0][-12:]])
txt=subprocess.run(['pdftotext',pdf,'-'],capture_output=True,text=True).stdout
print('bozuk karakter (�):', txt.count('\ufffd'), '| Türkçe harf:', sum(txt.count(c) for c in 'ğşıİöüçĞŞÖÜÇ'))
