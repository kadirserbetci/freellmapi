# Logosu olmayan markalar için hata kodu rehberindeki (işletme arşivi) panel fotoğraflarından logo kırpar.
# Kullanım: python3 -I scripts/kod-logolari.py <kontrol-sayfası-klasörü>  (koordinatlar 300 px hücreli kontrol sayfasına göredir)
import sys,os
from PIL import Image, ImageDraw
S=sys.argv[1]
# (marka, dosya, sayfa sırası, hücre x, hücre y, kutu sayfa koordinatı)
L=[('alpha','p047_0',0,0,(128,38,170,62)),('altus','p052_0',900,0,(1025,40,1072,58)),('arcelik','p055_0',900,320,(1003,348,1088,375)),
('baykan','p105_0',600,640,(830,770,888,790)),('blyss','p213_0',600,1280,(712,1395,782,1420)),('copa','p269_0',900,1600,(1012,1750,1065,1765)),
('emko','p383_0',900,0,(1040,40,1110,65)),('etna','p384_0',1200,0,(1205,25,1265,40)),('immergas','p437_0',1200,640,(1285,830,1410,858)),
('kiturami','p440_0',0,960,(0,1040,290,1080)),('maktek','p443_0',600,960,(622,1155,680,1170)),('remeha','p466_0',300,1280,(402,1300,472,1320)),
('sanica','p474_0',1500,1280,(1618,1358,1672,1372)),('termodinamik','p482_0',1500,1600,(1538,1672,1658,1690)),('hexel','p429_0',1500,320,(1570,405,1608,420)),
('thermex','p487_0',900,0,(990,25,1037,40)),('vessen','p524_0',900,320,(1015,390,1112,412))]
out=[]
for slug,f,cx,cy,(x0,y0,x1,y1) in L:
  im=Image.open(f'src/assets/kodfoto/{f}.webp').convert('RGB'); W,H=im.size
  t=im.copy(); t.thumbnail((294,294)); s=W/t.size[0]
  pad=4
  box=(max(0,int((x0-cx-pad)*s)),max(0,int((y0-cy-20-pad)*s)),min(W,int((x1-cx+pad)*s)),min(H,int((y1-cy-20+pad)*s)))
  c=im.crop(box); out.append((slug,c,box,(W,H)))
sh=Image.new('RGB',(900,len(out)*90),'white'); d=ImageDraw.Draw(sh)
for i,(slug,c,box,wh) in enumerate(out):
  c2=c.copy(); c2.thumbnail((600,80)); sh.paste(c2,(250,i*90+5)); d.text((5,i*90+30),f'{slug} {c.size} {box} {wh}',fill='red')
sh.save(S+'/logo-kirp.png')
# Kaydet: model adı ve fazlalıklar kırpılır, küçükler 2 kat büyütülür
import json
KES={'remeha':(0,0,1,.66),'vessen':(0,0,1,.62),'immergas':(0,0,1,.74),'kiturami':(0,0,.56,1),'blyss':(0,0,.77,1)}
harita={}
for slug,c,box,wh in out:
  fx0,fy0,fx1,fy1=KES.get(slug,(0,0,1,1)); w,h=c.size
  c=c.crop((int(fx0*w),int(fy0*h),int(fx1*w),int(fy1*h)))
  k=max(1,min(3,int(120/c.size[1]) or 1))
  if c.size[1]<60: c=c.resize((c.size[0]*k,c.size[1]*k),Image.LANCZOS)
  c.save(f'src/assets/markalar/{slug}-logo.webp','WEBP',quality=90)
  harita[slug]={'file':f'{slug}-logo.webp','w':c.size[0],'h':c.size[1]}
json.dump(harita,open('src/content/kod-logolari.json','w'),indent=1)
print(len(harita))
