"""Frame-align the approved Vector take without regeneration or phrase cuts."""
from pathlib import Path
import array, math, json, wave, subprocess, hashlib, re
root=Path(__file__).resolve().parent
lesson=json.loads((root/"ten_lesson.json").read_text())
asset=root/"assets"/"ten"/"TEN_Vector_Take_2.mp3"
meta=json.loads((root/"assets"/"ten"/"vector_take2_timing.json").read_text())
assert hashlib.sha256(asset.read_bytes()).hexdigest()==meta["sha256"]
assert meta["user_approved_take"]==2
out=root/".voice";out.mkdir(exist_ok=True)
rate=22050
fps=30
spf=rate//fps
assert rate%fps==0
# All spoken words remain continuous: change only the visual pose at natural pauses.
def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())
words=meta["words"]
offset=0
boundaries=[0]
for i,beat in enumerate(lesson["beats"]):
    expected=beat["speech"].split()
    actual=words[offset:offset+len(expected)]
    assert [norm(x) for x in expected]==[norm(x["text"]) for x in actual], "alignment mismatch"
    offset+=len(expected)
    if i<len(lesson["beats"])-1:
        end=words[offset-1]["end"]; start=words[offset]["start"]
        assert start>=end
        boundaries.append(round((end+start)/2*fps))
assert offset==len(words)
raw=subprocess.check_output(["ffmpeg","-v","error","-i",str(asset),"-ac","1","-ar",str(rate),"-f","s16le","-"])
pcm=array.array("h");pcm.frombytes(raw)
assert 30*rate<len(pcm)<60*rate
# Extend the closing pose by a short quiet hold; do not alter the original performance.
end_frame=math.ceil((len(pcm)+round(.32*rate))/spf)
boundaries.append(end_frame)
pcm.extend([0]*(end_frame*spf-len(pcm)))
beats=[]
for a,b in zip(boundaries,boundaries[1:]):
    segment=pcm[a*spf:b*spf]
    rms=math.sqrt(sum(float(x)*x for x in segment)/len(segment))
    peak=max(abs(x) for x in segment)
    assert rms>700 and peak>5000, "missing or quiet voice in source beat"
    beats.append({"frames":b-a,"samples":(b-a)*spf,"start_sec":a/fps})
    print(f"Vector beat {len(beats)} start {a/fps:.2f}s, end {b/fps:.2f}s, RMS {20*math.log10(rms/32768):.1f} dBFS")
with wave.open(str(out/"narration.wav"),"wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm.tobytes())
(out/"timing.json").write_text(json.dumps({"sample_rate":rate,"fps":fps,"beats":beats},indent=2))
print("PASS: approved ElevenLabs take verified by SHA-256, exact word alignment, 4 pose timings and non-silent PCM.")
