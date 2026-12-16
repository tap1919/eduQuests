import json
from pathlib import Path
p=Path("manim/rendered/ten_explains_preview.mp4")
m=json.loads(Path("manim/rendered/preview_metadata.json").read_text())
v=next(s for s in m["streams"] if s["codec_type"]=="video")
a=next(s for s in m["streams"] if s["codec_type"]=="audio")
assert v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p"
assert (v["width"],v["height"])==(1280,720)
assert a["codec_name"]=="aac"
assert 20<float(m["format"]["duration"])<65
assert abs(float(v["duration"])-float(a["duration"]))<1.0
assert 0<p.stat().st_size<8*1024*1024
print("PASS: animated 720p H.264 MP4, AAC voice track, synchronized duration and size.")
