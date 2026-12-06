"""Builds www/js/city-sky.js: where the sun or moon, two clouds, a flock of birds and the stars go above
each city drawing so that none of them touch it, even while they drift.

Each drawing is rendered once (Playwright + Chromium) to find, for every x, the highest inked point;
the sky objects are then placed in the clear space above. Coordinates are in the scene's frame,
viewBox 0 -36 600 126 (the drawing's own frame plus 20 units of extra sky).
Run after tools/city_art.py: python3 tools/city_sky.py"""
import asyncio, io, json, os, re
from playwright.async_api import async_playwright
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..')
TOP = -36          # highest y the scene shows
ART_VIEWBOX = 'viewBox="0 -16 600 106"'


async def measure(src, ids):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 600, 'height': 130}, device_scale_factor=1)
        await pg.set_content("<html><body style='margin:0;background:#fff;--gold:#000'><div id=a></div><script>" + src + "</script></body></html>")
        out = {}
        for cid in ids:
            await pg.evaluate("([id, vb]) => { document.getElementById('a').innerHTML = CITY_ART[id].replace(vb, 'viewBox=\"0 -40 600 130\" width=600 height=130 style=\"display:block\"') }", [cid, ART_VIEWBOX])
            im = Image.open(io.BytesIO(await pg.screenshot(clip={'x': 0, 'y': 0, 'width': 600, 'height': 130}))).convert('L')
            px = im.load()
            tops = []
            for x in range(600):
                t = 90
                for y in range(130):
                    if px[x, y] < 238:
                        t = y - 40
                        break
                tops.append(t)
            out[cid] = tops
        await b.close()
    return out


def clear(tops, x1, x2, bottom, margin=4):
    x1, x2 = max(0, int(x1)), min(599, int(x2))
    return min(tops[x1:x2 + 1]) > bottom + margin


def overlaps(a, b):
    return not (a[2] < b[0] or b[2] < a[0] or a[3] < b[1] or b[3] < a[1])


def place(tops, seed=0):
    r = __import__('random').Random(seed)
    sun_x = r.choice([110, 170, 430, 470, 505])
    sun_y = TOP + r.choice([26, 30, 34])
    # Sun / moon: a 46x46 box around the centre. Prefer the upper right, then the upper left.
    best = None
    for cx in range(60, 545, 5):
        for cy in range(TOP + 24, 26):
            if not clear(tops, cx - 25, cx + 25, cy + 23):
                continue
            score = -abs(cx - sun_x) * 0.5 - abs(cy - sun_y) * 2.2
            if best is None or score > best[0]:
                best = (score, cx, cy)
    if best is None:
        cx = max(range(60, 545, 5), key=lambda x: min(tops[x - 25:x + 26]))
        best = (0, cx, max(TOP + 24, min(tops[cx - 25:cx + 26]) - 30))
    sun = (best[1], best[2])
    taken = [(sun[0] - 30, sun[1] - 30, sun[0] + 30, sun[1] + 30)]

    def fit(w, h, xs, drift_max, prefer_y):
        cand = None
        for x in xs:
            for y in range(TOP + h + 1, 30):
                for dx in range(drift_max, -1, -10):
                    box = (x - 2, y - h, x + w + dx + 2, y + 2)
                    if box[0] < 8 or box[2] > 592:
                        continue
                    if not clear(tops, box[0], box[2], y + 2):
                        continue
                    if any(overlaps(box, t) for t in taken):
                        continue
                    score = dx * 0.4 - abs(y - prefer_y) * 1.6
                    if cand is None or score > cand[0]:
                        cand = (score, x, y, dx, box)
                    break
        return cand

    clouds = []
    lanes = [(range(30, 250, 6), TOP + r.choice([14, 18, 24])), (range(230, 470, 6), TOP + r.choice([20, 26, 32])), (range(380, 540, 6), TOP + r.choice([16, 22]))]
    if sun[0] > 300:
        lanes = lanes[:2]
    else:
        lanes = [lanes[1], lanes[2]]
    for xs, prefer in lanes:
        c = fit(46, 12, xs, 50, prefer)
        if c:
            clouds.append([c[1], c[2], c[3]])
            taken.append(c[4])
    birds = None
    start = r.choice([60, 120, 200, 280, 340])
    for xs in (range(start, start + 200, 6), range(30, 560, 6)):
        c = fit(40, 12, xs, 60, TOP + r.choice([28, 34, 40]))
        if c:
            birds = [c[1], c[2], c[3]]
            taken.append(c[4])
            break
    stars = []
    for i, (x, y) in enumerate([(40, -22), (78, 2), (118, -30), (160, -12), (205, 8), (250, -26), (296, -6), (338, -30), (384, 4), (430, -18), (470, -32), (520, 10), (566, -14)]):
        if clear(tops, x - 2, x + 2, y + 2, 5) and not any(overlaps((x - 2, y - 2, x + 2, y + 2), t) for t in taken[:1]):
            stars.append([x, y])
    return {'sun': list(sun), 'clouds': clouds, 'birds': birds, 'stars': stars}


def main():
    src = open(os.path.join(ROOT, 'www/js/city-art.js')).read()
    ids = re.findall(r'^  (\w+):', src, re.M)
    tops = asyncio.run(measure(src, ids))
    sky = {cid: place(tops[cid], sum(map(ord, cid))) for cid in ids}
    out = ('/* Where the sky goes above each city drawing (scene frame: viewBox 0 -36 600 126). '
           'Generated by tools/city_sky.py from the drawings; do not edit by hand.\n'
           '   sun: [cx, cy]; clouds: [[x, y, drift]]; birds: [x, y, drift]; stars: [[x, y]] */\n'
           'const CITY_SKY = ' + json.dumps(sky, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'www/js/city-sky.js'), 'w').write(out)
    missing = [k for k, v in sky.items() if len(v['clouds']) < 2 or not v['birds']]
    print(len(sky), 'skies;', 'partial:', missing)


if __name__ == '__main__':
    main()
