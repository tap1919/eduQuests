import json
from pathlib import Path
p=Path("manim/rendered/hidden_values_preview.mp4")
m=json.loads(Path("manim/rendered/preview_metadata.json").read_text())
v=next(s for s in m["streams"] if s["codec_type"]=="video")
assert v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p"
assert (v["width"],v["height"])==(1280,720)
assert 10<float(m["format"]["duration"])<40
assert 0<p.stat().st_size<5*1024*1024
print("PASS: H.264 MP4, 720p, duration and file-size checks.")
