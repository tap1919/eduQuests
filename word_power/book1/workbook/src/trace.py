import sys, numpy as np
from PIL import Image, ImageFilter
def trace(src, out, box=(30,265,700,745)):
    im = Image.open(src).convert('RGB').crop(box)
    im = im.resize((im.width*5//2, im.height*5//2), Image.LANCZOS)
    v = np.array(im.convert('HSV'))[...,2].astype(np.int16)
    g = im.convert('L')
    loc = np.array(g.filter(ImageFilter.BoxBlur(18))).astype(np.int16)
    gv = np.array(g.filter(ImageFilter.GaussianBlur(1.2))).astype(np.int16)
    ink = (v < 95) | ((gv < loc - 22) & (v < 150))
    m = Image.fromarray((ink*255).astype(np.uint8))
    m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))   # close small gaps
    a = np.array(m) > 0
    # drop specks: remove pixels whose 7x7 neighbourhood has very little ink
    dens = np.array(Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.BoxBlur(3))) 
    a = a & (dens > 40)
    Image.fromarray(np.where(a, 25, 255).astype(np.uint8)).convert('RGB').save(out)
if __name__=="__main__":
  for w in sys.argv[1:]:
    trace(f'/tmp/wp1/word-power-play/wp/{w}.webp', f'/tmp/wb/{w}-line.png')
