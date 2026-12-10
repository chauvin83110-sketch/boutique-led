# Test des voix du feuilleton : les 3 répliques de l'ép. 1 avec les voix Voicebox actuelles (Odette = Kokoro siwis, Martine = Qwen3 « qwen-330 »).
# Usage : python3 -I voix-voicebox.py  (Voicebox ouvert) -> 1-odette-voicebox.wav, 2-…, 3-martine-voicebox.wav à côté de ce script.
import importlib.util, os
ICI = os.path.dirname(os.path.abspath(__file__))
s = importlib.util.spec_from_file_location("fm", os.path.expanduser("~/Desktop/Avatar IA/faire-motion.py")); fm = importlib.util.module_from_spec(s); s.loader.exec_module(fm)
R = [("odette", "Donne-moi ça. À ton âge, c'est de l'argent jeté."), ("odette", "Tiens, Biscotte ! Un nouveau jouet !"), ("martine", "Odette ! C'est mon masque !")]
for i, (qui, t) in enumerate(R, 1):
    out = f"{ICI}/{i}-{qui}-voicebox.wav"; fm.voix(t, out, qui); print(out, f"{fm.duree(out):.1f} s")
