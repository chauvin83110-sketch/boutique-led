# Récupère une vidéo TikTok publique depuis sa page (sans yt-dlp) : playAddr + cookies de la page.
import sys, re, json, subprocess, tempfile, os
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
url, out = sys.argv[1], sys.argv[2]
cj = tempfile.mktemp(); html = subprocess.run(["curl","-s","-L","-A",UA,"-c",cj,url], capture_output=True, text=True).stdout
m = re.search(r'<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>', html, re.S)
item = json.loads(m.group(1))["__DEFAULT_SCOPE__"]["webapp.video-detail"]["itemInfo"]["itemStruct"]
v = item["video"]; play = v.get("playAddr") or v["downloadAddr"]
subprocess.run(["curl","-s","-L","-A",UA,"-b",cj,"-e","https://www.tiktok.com/","-o",out,play], check=True); os.remove(cj)
st = item.get("stats", {})
print(json.dumps({"fichier": out, "desc": item.get("desc"), "duree": v.get("duration"), "vues": st.get("playCount"), "partages": st.get("shareCount"), "commentaires": st.get("commentCount"), "likes": st.get("diggCount"), "musique": item.get("music",{}).get("title")}, ensure_ascii=False))
