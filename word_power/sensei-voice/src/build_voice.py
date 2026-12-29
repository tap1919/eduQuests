# Rebuild all voice zips (Word Power I and II, play + SCORM) from the untouched originals.
# python3 build_voice.py   (needs ffmpeg; writes zips beside the originals' voice folders)
import os, re, shutil, subprocess, sys, zipfile, json
P = '/mnt/project-files/word-power'
V = P + '/sensei-voice-pilot'
SRC = V + '/src'
W = '/tmp/vbuild'
shutil.rmtree(W, ignore_errors=True); os.makedirs(W + '/a')
ids = [l['id'] for l in json.load(open(V + '/lines.json'))['lines']]
for i in ids:  # 64 kbps mono for the game
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', '%s/%s.mp3' % (V, i), '-ac', '1', '-b:a', '64k', '%s/a/sensei-%s.mp3' % (W, i)], check=True)
def patch(html_in, html_out, adir):
    subprocess.run([sys.executable, SRC + '/patch.py', html_in, W + '/p1.html'], check=True)
    subprocess.run([sys.executable, SRC + '/patch2.py', W + '/p1.html', html_out], check=True)
    if adir != 'wp':
        h = open(html_out, encoding='utf-8').read()
        assert h.count("'wp/sensei-'") == 1
        open(html_out, 'w', encoding='utf-8').write(h.replace("'wp/sensei-'", "'%s/sensei-'" % adir))
def rebuild(src_zip, dst_zip, html_name, adir, prefix, manifest):
    zin = zipfile.ZipFile(src_zip)
    tmp = W + '/src.html'; open(tmp, 'wb').write(zin.read(prefix + html_name))
    out = W + '/out.html'; patch(tmp, out, adir)
    zo = zipfile.ZipFile(dst_zip, 'w', zipfile.ZIP_DEFLATED)
    for it in zin.infolist():
        n = it.filename
        if n == prefix + html_name: zo.write(out, n); continue
        data = zin.read(n)
        if manifest and n == 'imsmanifest.xml':
            s = data.decode('utf-8')
            files = ''.join('      <file href="%s/sensei-%s.mp3"/>\n' % (adir, i) for i in ids)
            s = re.sub(r'\s*<file href="%s/sensei-[^"]+"/>' % adir, '', s)
            s = s.replace('<file href="%s"/>' % html_name, '<file href="%s"/>\n%s' % (html_name, files.rstrip('\n')), 1)
            data = s.encode('utf-8')
        zo.writestr(it, data)
    for i in ids: zo.write('%s/a/sensei-%s.mp3' % (W, i), '%s%s/sensei-%s.mp3' % (prefix, adir, i))
    zo.close(); print(dst_zip, os.path.getsize(dst_zip))
rebuild(P + '/word-power-play.zip', V + '/word-power-play-voice.zip', 'index.html', 'wp', 'word-power-play/', False)
rebuild(P + '/scorm/word-power-scorm12.zip', V + '/word-power-scorm12-voice.zip', 'words.html', 'wp', '', True)
B2 = P + '/book2/word-power-ii'
rebuild(B2 + '/word-power-ii-play.zip', B2 + '/word-power-ii-play-voice.zip', 'index.html', 'wp2', 'word-power-ii/', False)
rebuild(B2 + '/word-power-ii-scorm12.zip', B2 + '/word-power-ii-scorm12-voice.zip', 'words2.html', 'wp2', '', True)
