# Analyse une vidéo sans la lire à l'écran : transcription horodatée (Whisper de Voicebox, par phrases
# coupées aux silences), coupes de plans, images à 0/0,5/1/2/3 s. Usage : analyser.py video.mp4 langue
import sys, re, json, subprocess, os, tempfile
v, lang = sys.argv[1], sys.argv[2]
R = os.path.dirname(os.path.abspath(__file__)); nom = os.path.basename(v)[:-4]
out = f"{R}/analyse/{nom}"; os.makedirs(out, exist_ok=True)
run = lambda *a: subprocess.run(a, capture_output=True, text=True)
dur = float(run("ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",v).stdout)
# coupes de plans
log = run("ffmpeg","-nostdin","-i",v,"-vf","select='gt(scene,0.3)',showinfo","-f","null","-").stderr
coupes = [round(float(x),2) for x in re.findall(r"pts_time:([\d.]+)", log)]
plans = len(coupes) + 1
# images des 3 premières secondes
for t in ["0","0.5","1","2","3"]:
    run("ffmpeg","-nostdin","-v","error","-y","-ss",t,"-i",v,"-frames:v","1","-vf","scale=540:-2",f"{out}/{nom}_{t.replace('.','-')}s.jpg")
# phrases : silences -> segments de 1,5 s minimum
wav = tempfile.mktemp(suffix=".wav"); run("ffmpeg","-nostdin","-v","error","-y","-i",v,"-vn","-ac","1","-ar","16000",wav)
segs = [(x/2, min(x/2+3, dur)) for x in range(0, int(dur*2), 6)]  # fenêtres de 3 s (la musique masque les silences)
def tr(a, b):
    w = tempfile.mktemp(suffix=".wav"); run("ffmpeg","-nostdin","-v","error","-y","-i",wav,"-ss",str(a),"-to",str(b),w)
    t = json.loads(run("curl","-s","-m","180","-F",f"file=@{w}","-F",f"language={lang}","localhost:17493/transcribe").stdout)["text"]; os.remove(w)
    t = re.sub(r"\.{3,}", "…", t).strip()
    vu, garde = {}, []  # boucle d'hallucination Whisper : une phrase répétée n'est gardée qu'une fois
    for ph in re.split(r"(?<=[.!?…])\s+", t):
        if ph and vu.get(ph.lower(), 0) == 0: garde.append(ph)
        vu[ph.lower()] = vu.get(ph.lower(), 0) + 1
    return " ".join(garde)
phrases = [(round(a,1), round(b,1), tr(a,b)) for a,b in segs]
complet = json.loads(run("curl","-s","-m","180","-F",f"file=@{wav}","-F",f"language={lang}","localhost:17493/transcribe").stdout)["text"]; os.remove(wav)
res = dict(video=nom, duree=round(dur,1), plans=plans, plan_moyen=round(dur/plans,2), coupes=coupes,
           coupes_5s=[c for c in coupes if c < 5], phrases=phrases, transcription_complete=re.sub(r"\.{3,}","…",complet))
json.dump(res, open(f"{out}/{nom}.json","w"), ensure_ascii=False, indent=1)
print(nom, res["duree"], "s,", plans, "plans, plan moyen", res["plan_moyen"], "s, coupes<5s", res["coupes_5s"])
