# Test des voix du feuilleton avec Pocket TTS (Kyutai, modèle french_24l, voix du catalogue, pas de clonage).
# Pour chaque réplique : 4 prises, on garde celle que Whisper (Voicebox ouvert) comprend le mieux.
# Usage : python3 -I voix-pocket.py
import subprocess, json, difflib, re, os, shutil, sys
ICI = os.path.dirname(os.path.abspath(__file__)); PT = f"{ICI}/pocket-tts-env/bin/pocket-tts"
R = [("1-odette-pocket", "caro_davy", "Donne-moi ça. À ton âge, c'est de l'argent jeté."),
     ("2-odette-pocket", "caro_davy", "Tiens, Biscotte ! Un nouveau jouet !"),
     ("3-martine-pocket", "mary", "Odette ! C'est mon masque !"),
     ("3-martine-pocket-variante-estelle", "estelle", "Odette ! C'est mon masque !")]
norm = lambda s: re.sub(r"[^a-zàâçéèêëîïôûùüœ ]", " ", s.lower()).split()
def score(wav, texte):
    t = json.loads(subprocess.run(["curl", "-s", "-m", "180", "-F", f"file=@{wav}", "--form-string", "language=fr", "http://127.0.0.1:17493/transcribe"], capture_output=True, text=True).stdout)["text"]
    a, b = norm(texte), norm(t)[:len(norm(texte))]  # Whisper invente souvent une suite sur les clips courts : on ne compare que le début
    return difflib.SequenceMatcher(None, a, b).ratio(), t
for nom, voix, texte in R:
    best = (-1, "")
    for k in range(4):
        w = f"{ICI}/.prise-{k}.wav"
        subprocess.run(["nice", PT, "generate", "-q", "--language", "french_24l", "--voice", voix, "--text", texte, "--output-path", w], check=True, capture_output=True)
        s, t = score(w, texte)
        if s > best[0]: best = (s, t); shutil.copy(w, f"{ICI}/{nom}.wav")
        os.remove(w)
    print(f"{nom} ({voix}) : {best[0]:.2f} | {best[1][:80]}")
assert all(os.path.exists(f"{ICI}/{n}.wav") for n, _, _ in R)
