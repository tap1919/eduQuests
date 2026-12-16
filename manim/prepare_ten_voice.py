"""Generate a PCM narration bed aligned exactly to 30fps video beats."""
from pathlib import Path
import array, math, json, wave, subprocess
root=Path(__file__).resolve().parent
data=json.loads((root/"ten_lesson.json").read_text())
out=root/".voice";out.mkdir(exist_ok=True)
rate=22050
samples_per_frame=rate//30
assert rate%30==0
bed=array.array("h")
beats=[]
for i,beat in enumerate(data["beats"]):
    source=out/f"raw_{i}.wav"
    converted=out/f"clip_{i}.wav"
    subprocess.run(["espeak-ng","-v","en-us","-s","145","-p","39","-w",str(source),beat["speech"]],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",str(source),"-ac","1","-ar",str(rate),"-c:a","pcm_s16le",str(converted)],check=True)
    with wave.open(str(converted),"rb") as w:
        assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(rate,1,2)
        clip=array.array("h",w.readframes(w.getnframes()))
    rms=math.sqrt(sum(float(x)*x for x in clip)/len(clip))
    peak=max(abs(x) for x in clip)
    assert rms>50 and peak>200, "TTS returned silence"
    gain=min(32768*10**(-17/20)/rms, 29000/peak)
    clip=array.array("h",(round(x*gain) for x in clip))
    # Small tail pause then round upward to a complete 30fps video frame.
    nframes=math.ceil((len(clip)+int(.32*rate))/samples_per_frame)
    n=nframes*samples_per_frame
    clip.extend([0]*(n-len(clip)))
    bed.extend(clip)
    beats.append({"frames":nframes,"samples":n})
with wave.open(str(out/"narration.wav"),"wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(bed.tobytes())
(out/"timing.json").write_text(json.dumps({"sample_rate":rate,"fps":30,"beats":beats},indent=2))
print(f"PASS: prepared 4 non-silent frame-aligned narration clips, {len(bed)/rate:.2f} seconds.")
