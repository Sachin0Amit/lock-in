#!/usr/bin/env python3
"""fetch_fchem5_rasters.py — CHEMISTRY RUN 10: the ch.5 raster pipeline
(instrument (c), Wikimedia Commons — the z-ai image path stays 401; the RUN 9
Commons pipeline re-run on the ch.5 slots). Six topic-matched, freely-licensed
Commons originals, downloaded to public/figures/foundation-chemistry/ as webp,
provenance logged in SOURCE_LOG.md. The NO-WATERMARK GATE is applied AFTER
download by the orchestrator's native-resolution + corner-zoom inspection.
"""
import os, subprocess, sys, json, urllib.request, urllib.parse

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/foundation-chemistry")
os.makedirs(OUT, exist_ok=True)

# slot filename -> (Commons File: title, width)
FILES = [
    ("fchem-5-1-lewis.webp",     ("Gilbert Newton Lewis.jpg", 1024)),
    ("fchem-5-2-halite.webp",    ("Halit-Kristalle.jpg", 1024)),
    ("fchem-5-3-diamond.webp",   ("Diamant bruyant.jpg", 1024)),
    ("fchem-5-4-copper.webp",    ("Kupferdraetze.jpg", 1024)),
    ("fchem-5-5-strider.webp",   ("Aquarius najas.jpg", 1024)),
    ("fchem-5R-specimens.webp",  ("Minerals collezione.jpg", 1024)),
]

def fetch(title, width):
    # RUN 11: the Commons API route (iiprop=url + iiurlwidth) per the pointer plan
    import time, json as _json
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json"
           "&prop=imageinfo&iiprop=url&iiurlwidth=" + str(width) +
           "&titles=" + urllib.parse.quote("File:" + title))
    req = urllib.request.Request(api, headers={"User-Agent": "LockInAuthoringBot/1.0 (education; contact repo owner)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        payload = _json.loads(r.read().decode("utf-8"))
    pages = payload["query"]["pages"]
    info = next(iter(pages.values()))["imageinfo"][0]
    url = info.get("thumburl") or info["url"]
    time.sleep(2)
    req2 = urllib.request.Request(url, headers={"User-Agent": "LockInAuthoringBot/1.0 (education; contact repo owner)"})
    with urllib.request.urlopen(req2, timeout=90) as r:
        data = r.read()
    time.sleep(4)
    return data

def to_webp(data, dst):
    src = "/tmp/fchem5-raster-src"
    with open(src, "wb") as f:
        f.write(data)
    # try PIL first, then ImageMagick
    try:
        from PIL import Image
        im = Image.open(src)
        im.save(dst, "WEBP", quality=88, method=6)
        return im.size
    except Exception:
        r = subprocess.run(["convert", src, "-quality", "88", dst], capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError("convert failed: " + r.stderr[:200])
        from PIL import Image
        return Image.open(dst).size

if __name__ == "__main__":
    results = []
    for dst, (title, width) in FILES:
        path = os.path.join(OUT, dst)
        try:
            data = fetch(title, width)
            size = to_webp(data, path)
            kb = os.path.getsize(path) // 1024
            print(f"OK {dst} <- File:{title} ({size[0]}x{size[1]}, {kb} KB)")
            results.append({"slot": dst, "commons": f"File:{title}", "px": size, "kb": kb})
        except Exception as e:
            print(f"FAIL {dst} <- File:{title}: {e}")
            results.append({"slot": dst, "commons": f"File:{title}", "error": str(e)[:120]})
    print(json.dumps(results, indent=1))
