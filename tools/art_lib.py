"""Small drawing kit for the city line drawings (600x90 frame, ground at y=88).

Every helper returns SVG path data. Drawings are built from three layers: a faint background
skyline, a lighter detail stroke and the main landmark stroke, all in var(--gold)."""
import math

G = 88  # ground line


def f(n):
    return f'{n:.1f}'.rstrip('0').rstrip('.')


def P(*parts):
    return ' '.join(p for p in parts if p)


def line(x1, y1, x2, y2):
    return f'M{f(x1)} {f(y1)} L{f(x2)} {f(y2)}'


def poly(pts, close=False):
    s = 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts)
    return s + (' Z' if close else '')


def rect(x, y, w, h):
    return f'M{f(x)} {f(y)} h{f(w)} v{f(h)} h{f(-w)} Z'


def box(x1, top, x2, base=G):
    """Open-bottomed building outline standing on the ground."""
    return f'M{f(x1)} {f(base)} V{f(top)} H{f(x2)} V{f(base)}'


def hline(x1, x2, y):
    return line(x1, y, x2, y)


def vlines(xs, y1, y2):
    return ' '.join(line(x, y1, x, y2) for x in xs)


def hlines(x1, x2, ys):
    return ' '.join(hline(x1, x2, y) for y in ys)


def frange(a, b, step):
    out, x = [], a
    while x <= b + 1e-6:
        out.append(x)
        x += step
    return out


def circle(cx, cy, r):
    return f'M{f(cx - r)} {f(cy)} A{f(r)} {f(r)} 0 1 0 {f(cx + r)} {f(cy)} A{f(r)} {f(r)} 0 1 0 {f(cx - r)} {f(cy)}'


def arc(cx, cy, r, a1, a2):
    """Arc in degrees, 0 = right, 90 = down (SVG y axis)."""
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    x2, y2 = cx + r * math.cos(math.radians(a2)), cy + r * math.sin(math.radians(a2))
    large = 1 if abs(a2 - a1) > 180 else 0
    sweep = 1 if a2 > a1 else 0
    return f'M{f(x1)} {f(y1)} A{f(r)} {f(r)} 0 {large} {sweep} {f(x2)} {f(y2)}'


def arch(x1, x2, base, top):
    """Pointed-ish quadratic arch from x1 to x2."""
    return f'M{f(x1)} {f(base)} Q{f((x1 + x2) / 2)} {f(top)} {f(x2)} {f(base)}'


def door(x, w, base, h):
    """Round-headed opening: straight sides, semicircle top."""
    r = w / 2
    return f'M{f(x)} {f(base)} V{f(base - h + r)} A{f(r)} {f(r)} 0 0 1 {f(x + w)} {f(base - h + r)} V{f(base)}'


def pointed_door(x, w, base, h):
    r = w * 0.62
    s = base - h + w * 0.55
    return f'M{f(x)} {f(base)} V{f(s)} Q{f(x)} {f(base - h + 2)} {f(x + w / 2)} {f(base - h)} Q{f(x + w)} {f(base - h + 2)} {f(x + w)} {f(s)} V{f(base)}'


def arcade(x1, x2, base, h, n, pointed=False):
    w = (x2 - x1) / n
    fn = pointed_door if pointed else door
    return ' '.join(fn(x1 + i * w + w * 0.14, w * 0.72, base, h) for i in range(n))


def windows(x, y, cols, rows, dx, dy, w=3, h=4):
    return ' '.join(rect(x + i * dx, y + j * dy, w, h) for i in range(cols) for j in range(rows))


def dome(cx, base, w, h):
    """Half-ellipse dome sitting on y=base."""
    k = 1.33 * h
    return f'M{f(cx - w / 2)} {f(base)} C{f(cx - w / 2)} {f(base - k)} {f(cx + w / 2)} {f(base - k)} {f(cx + w / 2)} {f(base)}'


def ribbed_dome(cx, base, w, h, ribs=4):
    out = [dome(cx, base, w, h)]
    for i in range(1, ribs):
        t = i / ribs
        x = cx - w / 2 + w * t
        out.append(f'M{f(x)} {f(base)} Q{f(cx + (x - cx) * 0.55)} {f(base - h * 0.95)} {f(cx)} {f(base - h)}')
    return P(*out)


def onion(cx, base, w, h):
    l, r = cx - w / 2, cx + w / 2
    return (f'M{f(l)} {f(base)} C{f(l - w * 0.22)} {f(base - h * 0.45)} {f(cx - w * 0.12)} {f(base - h * 0.7)} {f(cx)} {f(base - h)} '
            f'C{f(cx + w * 0.12)} {f(base - h * 0.7)} {f(r + w * 0.22)} {f(base - h * 0.45)} {f(r)} {f(base)}')


def spire(cx, base, w, h):
    return poly([(cx - w / 2, base), (cx, base - h), (cx + w / 2, base)])


def finial(cx, y, h=5):
    return P(line(cx, y, cx, y - h), circle(cx, y - h - 1.2, 1.2))


def crescent_finial(cx, y, h=6):
    return P(line(cx, y, cx, y - h), arc(cx, y - h - 2, 2.2, 200, 520 - 200))


def cross(cx, y, h=7):
    return P(line(cx, y, cx, y - h), line(cx - 2.5, y - h + 2.5, cx + 2.5, y - h + 2.5))


def minaret(cx, h, w=5, base=G, balconies=2, cap='cone'):
    top = base - h
    shaft_top = top + h * 0.16
    out = [box(cx - w / 2, shaft_top, cx + w / 2, base)]
    for i in range(balconies):
        y = shaft_top + (h * 0.84) * (0.18 + 0.26 * i)
        out.append(hline(cx - w / 2 - 1.6, cx + w / 2 + 1.6, y))
    if cap == 'cone':
        out.append(spire(cx, shaft_top, w + 1, h * 0.16))
    elif cap == 'square':
        out.append(rect(cx - w / 2 - 1, shaft_top - 6, w + 2, 6))
        out.append(onion(cx, shaft_top - 6, w * 0.7, 5))
    out.append(finial(cx, top, 3))
    return P(*out)


def pediment(x1, x2, y, h):
    return poly([(x1, y), ((x1 + x2) / 2, y - h), (x2, y)], close=True)


def colonnade(x1, x2, base, top, n, steps=2):
    xs = [x1 + (x2 - x1) * i / (n - 1) for i in range(n)]
    out = [vlines(xs, top, base - steps * 2), hline(x1 - 3, x2 + 3, top), hline(x1 - 3, x2 + 3, top + 2.5)]
    for s in range(steps):
        out.append(hline(x1 - 4 - s * 3, x2 + 4 + s * 3, base - (steps - s - 1) * 2 - 2 if s < steps - 1 else base - 0.0))
    return P(*out)


def gable_house(x, w, wall, roof, base=G, win=True):
    out = [box(x, base - wall, x + w, base), poly([(x - 1, base - wall), (x + w / 2, base - wall - roof), (x + w + 1, base - wall)])]
    if win and w >= 10:
        out.append(windows(x + w * 0.22, base - wall + 4, 2, max(1, int((wall - 8) / 8)), w * 0.36, 8, 2.6, 3.6))
    return P(*out)


def step_gable(x, w, wall, base=G, steps=3):
    """Dutch/Flemish stepped gable house."""
    pts = [(x, base), (x, base - wall)]
    sw = w / (2 * steps + 1)
    y = base - wall
    for i in range(steps):
        pts += [(x + sw * i, y), (x + sw * i, y - 4), ]
        y -= 4
        pts += [(x + sw * (i + 1), y)]
    pts += [(x + w - sw * steps, y), (x + w - sw * steps, y)]
    y2 = y
    for i in range(steps):
        pts += [(x + w - sw * (steps - i), y2 + 4 * i), (x + w - sw * (steps - i), y2 + 4 * (i + 1))]
    pts += [(x + w, base - wall), (x + w, base)]
    clean = []
    for p in pts:
        if not clean or (abs(clean[-1][0] - p[0]) > 0.01 or abs(clean[-1][1] - p[1]) > 0.01):
            clean.append(p)
    return P(poly(clean), windows(x + w * 0.25, base - wall + 5, 2, max(1, int((wall - 10) / 9)), w * 0.32, 9, 2.6, 4))


def bell_gable(x, w, wall, base=G):
    """Amsterdam canal house with a curved bell gable."""
    t = base - wall
    return P(f'M{f(x)} {f(base)} V{f(t)} Q{f(x + 1)} {f(t - 6)} {f(x + w * 0.3)} {f(t - 8)} V{f(t - 13)} '
             f'Q{f(x + w / 2)} {f(t - 17)} {f(x + w * 0.7)} {f(t - 13)} V{f(t - 8)} Q{f(x + w - 1)} {f(t - 6)} {f(x + w)} {f(t)} V{f(base)}',
             windows(x + w * 0.24, t + 4, 2, max(1, int((wall - 8) / 8)), w * 0.34, 8, 2.5, 3.6), rect(x + w * 0.42, t - 11, w * 0.16, 3))


def skyscraper(x, w, top, base=G, crown='flat', win=True):
    out = [box(x, top, x + w, base)]
    if crown == 'spire':
        out.append(line(x + w / 2, top, x + w / 2, top - 12))
    elif crown == 'stepped':
        out.append(P(box(x + w * 0.2, top - 6, x + w * 0.8, top), box(x + w * 0.35, top - 11, x + w * 0.65, top - 6), line(x + w / 2, top - 11, x + w / 2, top - 18)))
    elif crown == 'slant':
        out.append(line(x, top, x + w, top - 8))
    if win:
        out.append(vlines(frange(x + w * 0.25, x + w * 0.76, max(2.5, w * 0.25)), top + 4, base - 4))
    return P(*out)


def pagoda_roof(cx, y, w, h, lift=3):
    """Roof with upturned eaves, eave line at y, ridge at y-h."""
    l, r = cx - w / 2, cx + w / 2
    return (f'M{f(l - 2)} {f(y - lift)} Q{f(l + w * 0.12)} {f(y + 0.5)} {f(l + w * 0.2)} {f(y)} H{f(r - w * 0.2)} Q{f(r - w * 0.12)} {f(y + 0.5)} {f(r + 2)} {f(y - lift)} '
            f'M{f(l + w * 0.08)} {f(y - 0.5)} Q{f(l + w * 0.3)} {f(y - h * 0.4)} {f(cx - w * 0.18)} {f(y - h)} H{f(cx + w * 0.18)} Q{f(r - w * 0.3)} {f(y - h * 0.4)} {f(r - w * 0.08)} {f(y - 0.5)}')


def pagoda(cx, base, tiers, w0, tier_h, shrink=0.82, spire_h=10):
    out = []
    y, w = base, w0
    out.append(box(cx - w * 0.36, base - tier_h * 0.7, cx + w * 0.36, base))
    y = base - tier_h * 0.7
    for i in range(tiers):
        out.append(pagoda_roof(cx, y, w, tier_h * 0.45))
        top = y - tier_h * 0.45
        if i < tiers - 1:
            w *= shrink
            out.append(box(cx - w * 0.33, top - tier_h * 0.45, cx + w * 0.33, top))
            y = top - tier_h * 0.45
        else:
            y = top
    out.append(line(cx, y, cx, y - spire_h))
    out.append(hlines(cx - 2, cx + 2, [y - spire_h * 0.3, y - spire_h * 0.55, y - spire_h * 0.8]))
    return P(*out)


def palm(x, h, base=G, lean=4):
    top = (x + lean, base - h)
    out = [f'M{f(x)} {f(base)} Q{f(x + lean * 0.2)} {f(base - h * 0.5)} {f(top[0])} {f(top[1])}']
    for dx, dy, cx, cy in [(-13, 5, -7, -4), (13, 6, 7, -4), (-9, 9, -6, 1), (10, 10, 6, 2), (-3, -6, -3, -6), (5, -5, 4, -6)]:
        out.append(f'M{f(top[0])} {f(top[1])} Q{f(top[0] + cx)} {f(top[1] + cy)} {f(top[0] + dx)} {f(top[1] + dy)}')
    return P(*out)


def cypress(x, h, base=G, w=6):
    return f'M{f(x)} {f(base)} Q{f(x - w)} {f(base - h * 0.45)} {f(x)} {f(base - h)} Q{f(x + w)} {f(base - h * 0.45)} {f(x)} {f(base)}'


def tree(x, h, base=G, r=6):
    return P(line(x, base, x, base - h + r), circle(x, base - h + r * 0.2, r))


def waves(x1, x2, y, period=16, amp=1.6):
    n = int((x2 - x1) / period)
    s = f'M{f(x1)} {f(y)}'
    for i in range(n):
        a = x1 + i * period
        s += f' Q{f(a + period / 4)} {f(y - amp)} {f(a + period / 2)} {f(y)} T{f(a + period)} {f(y)}'
    return s


def water(x1, x2, y=G, rows=2):
    return P(*[waves(x1 + i * 7, x2 - i * 7, y + 0.0 - 0 + i * 0, 18 - i * 3, 1.4) if i == 0 else waves(x1 + 20 * i, x2 - 20 * i, y - 4 * i, 14, 1.1) for i in range(rows)])


def boat(x, y, w=26, sail=True):
    out = [f'M{f(x)} {f(y - 4)} L{f(x + w)} {f(y - 4)} L{f(x + w - 4)} {f(y)} H{f(x + 4)} Z']
    if sail:
        m = x + w * 0.45
        out.append(P(line(m, y - 4, m, y - 24), poly([(m + 1, y - 22), (m + 1, y - 6), (m + w * 0.42, y - 6)], close=True)))
    return P(*out)


def mountain(pts, snow=None):
    out = [poly(pts)]
    if snow:
        for (x, y) in snow:
            out.append(poly([(x - 6, y + 7), (x - 2, y + 4), (x + 1, y + 7), (x + 5, y + 5)]))
    return P(*out)


def suspension(x1, x2, deck, tw, top, cable_sag=0.8, hangers=12):
    """Two-tower suspension bridge from x1 to x2; towers at x1+tw and x2-tw."""
    t1, t2 = x1 + tw, x2 - tw
    mid = (t1 + t2) / 2
    low = deck - 3
    out = [hline(x1, x2, deck), hline(x1, x2, deck + 2.5)]
    for t in (t1, t2):
        out.append(P(line(t - 3, deck + 6, t - 3, top), line(t + 3, deck + 6, t + 3, top), hlines(t - 3, t + 3, [top + 2, top + (deck - top) * 0.45, deck - 4])))
    out.append(f'M{f(t1)} {f(top + 2)} Q{f(mid)} {f(low + (top - low) * (1 - cable_sag) + 2)} {f(t2)} {f(top + 2)}')
    out.append(f'M{f(x1)} {f(deck - 6)} Q{f((x1 + t1) / 2)} {f(deck - 7)} {f(t1)} {f(top + 2)} M{f(x2)} {f(deck - 6)} Q{f((x2 + t2) / 2)} {f(deck - 7)} {f(t2)} {f(top + 2)}')
    # hangers between the towers follow the parabola y = a(x-mid)^2 + c
    c = low + (top - low) * (1 - cable_sag) + 2 + (top + 2 - (low + (top - low) * (1 - cable_sag) + 2)) * 0.5
    a = ((top + 2) - c) / ((t1 - mid) ** 2)
    hs = []
    for i in range(1, hangers):
        x = t1 + (t2 - t1) * i / hangers
        y = a * (x - mid) ** 2 + c
        hs.append(line(x, y, x, deck))
    out.append(' '.join(hs))
    return P(*out)


def ferris(cx, cy, r, spokes=12):
    out = [circle(cx, cy, r), circle(cx, cy, r * 0.12), line(cx, cy, cx - r * 0.55, G), line(cx, cy, cx + r * 0.55, G)]
    for i in range(spokes):
        a = 2 * math.pi * i / spokes
        out.append(line(cx, cy, cx + r * math.cos(a), cy + r * math.sin(a)))
        out.append(rect(cx + r * math.cos(a) - 1.6, cy + r * math.sin(a) - 1, 3.2, 3))
    return P(*out)


def windmill(cx, h, base=G, blade=16, angle=20):
    body = poly([(cx - 7, base), (cx - 4.5, base - h), (cx + 4.5, base - h), (cx + 7, base)])
    cap = f'M{f(cx - 5.5)} {f(base - h)} Q{f(cx)} {f(base - h - 6)} {f(cx + 5.5)} {f(base - h)}'
    hub = (cx, base - h - 2)
    blades = []
    for k in range(4):
        a = math.radians(angle + 90 * k)
        ex, ey = hub[0] + blade * math.cos(a), hub[1] + blade * math.sin(a)
        px, py = -math.sin(a) * 3, math.cos(a) * 3
        blades.append(P(line(hub[0], hub[1], ex, ey), poly([(hub[0] + (ex - hub[0]) * 0.3, hub[1] + (ey - hub[1]) * 0.3), (ex, ey), (ex + px, ey + py), (hub[0] + (ex - hub[0]) * 0.3 + px, hub[1] + (ey - hub[1]) * 0.3 + py)])))
    return P(body, cap, door(cx - 2, 4, base, 7), *blades)


def lamp_post(x, h=14, base=G):
    return P(line(x, base, x, base - h), circle(x, base - h - 1.5, 1.5))


def stairs(x1, x2, base, n, step_h=2.5, inset=3):
    out = []
    for i in range(n):
        out.append(hline(x1 + i * inset, x2 - i * inset, base - i * step_h))
    return P(*out)


def rnd(seed):
    """Tiny deterministic generator so background skylines are stable between builds."""
    s = [seed * 2654435761 % 4294967296]

    def r():
        s[0] = (1103515245 * s[0] + 12345) % 2147483648
        return s[0] / 2147483648
    return r


def back_skyline(style, x1, x2, seed, lo=58, hi=74, skip=()):
    """A faint row of buildings behind the landmarks. style: euro, modern, arab, asia, hills, none."""
    r = rnd(seed)
    out = []
    x = x1
    while x < x2:
        w = 10 + r() * 16
        if any(a - 4 < x + w / 2 < b + 4 for a, b in skip):
            x += w + 2
            continue
        top = lo + r() * (hi - lo)
        if style == 'euro':
            if r() < 0.55:
                out.append(P(box(x, top, x + w, G), poly([(x, top), (x + w / 2, top - 5 - r() * 4), (x + w, top)])))
            else:
                out.append(box(x, top, x + w, G))
        elif style == 'modern':
            t = top - 18 - r() * 18
            out.append(box(x, t, x + w * 0.8, G))
        elif style == 'arab':
            out.append(box(x, top + 4, x + w, G))
            if r() < 0.3:
                out.append(dome(x + w / 2, top + 4, w * 0.6, 5))
        elif style == 'asia':
            out.append(box(x, top + 2, x + w, G))
            if r() < 0.45:
                out.append(f'M{f(x - 2)} {f(top + 1)} Q{f(x + w / 2)} {f(top - 4)} {f(x + w + 2)} {f(top + 1)}')
        elif style == 'hills':
            pass
        x += w + 1 + r() * 4
    if style == 'hills':
        pts, x = [(x1, G)], x1
        while x < x2:
            x += 30 + r() * 40
            pts.append((min(x, x2), lo + r() * (hi - lo)))
        pts.append((x2, G))
        out.append(' '.join(f'M{f(a[0])} {f(a[1])} Q{f((a[0] + b[0]) / 2)} {f(min(a[1], b[1]) - 6)} {f(b[0])} {f(b[1])}' for a, b in zip(pts, pts[1:])))
    return P(*out)


def svg(main, detail='', back='', ground=True):
    g = '<path d="M40 88 L560 88" />' if ground else ''
    layers = []
    if back:
        layers.append(f'<g class="a-back" stroke="var(--gold)" stroke-width="0.7" opacity="0.28" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{back}" /></g>')
    layers.append(f'<g class="a-detail" stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none" stroke-linecap="round" stroke-linejoin="round">{f"<path d={chr(34)}{detail}{chr(34)} />" if detail else ""}{g}</g>')
    layers.append(f'<g class="a-main" stroke="var(--gold)" stroke-width="1.2" opacity="0.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{main}" /></g>')
    return '<svg viewBox="0 -16 600 106" xmlns="http://www.w3.org/2000/svg">' + ''.join(layers) + '</svg>'
