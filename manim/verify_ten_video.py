import json
from pathlib import Path
p=Path("manim/rendered/ten_explains_vector_v3.mp4")
m=json.loads(Path("manim/rendered/preview_metadata.json").read_text())
v=next(s for s in m["streams"] if s["codec_type"]=="video")
a=next(s for s in m["streams"] if s["codec_type"]=="audio")
assert v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p"
assert (v["width"],v["height"])==(1280,720)
assert a["codec_name"]=="aac"
assert 20<float(m["format"]["duration"])<65
assert abs(float(v["duration"])-float(a["duration"]))<1.0
assert 0<p.stat().st_size<8*1024*1024
# Decode the actual muxed audio, not merely the track metadata.
import subprocess, array, math
raw=subprocess.check_output(["ffmpeg","-v","error","-i",str(p),"-map","0:a:0","-ac","1","-ar","22050","-f","s16le","-"])
pcm=array.array("h",raw)
timing=json.loads(Path("manim/.voice/timing.json").read_text())
offset=0
for i,beat in enumerate(timing["beats"]):
    n=beat["samples"]
    segment=pcm[offset:offset+n]
    assert len(segment)>=n-735
    rms=math.sqrt(sum(float(x)*x for x in segment)/len(segment))
    peak=max(abs(x) for x in segment)
    db=20*math.log10(max(rms,1)/32768)
    print(f"Beat {i+1}: decoded AAC RMS {db:.1f} dBFS, peak {peak}")
    assert -32<db<-7 and peak>5000, "missing/quiet/overloud speech"
    offset+=n
print("PASS: 720p video, AAC audio decoded, all 4 speech segments contain audible-level samples.")
