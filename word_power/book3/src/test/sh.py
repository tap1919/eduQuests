from PIL import Image
def sheet(fs,h,out):
    ims=[Image.open(f).convert('RGB') for f in fs]; ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]
    S=Image.new('RGB',(sum(i.width for i in ims)+10*len(ims),h),'red');x=0
    for i in ims:S.paste(i,(x,0));x+=i.width+10
    S.save(out)
sheet(['bslip-1024x600.png','bslip-844x390.png','bpause-390x844.png'],600,'b.png')
sheet(['cover-1024x768.png','story-1024x768.png'],768,'c.png')
sheet(['d-check.png','d-popup.png'],768,'d.png')
sheet(['d-coach.png','d-write.png'],768,'e.png')
sheet(['d-bwin.png','d-blose.png'],768,'f.png')
