"""Builds www/js/city-art.js: one gold line drawing per city (600x90, ground at y=88) and, for each
drawing, where the sky (sun or moon, clouds, birds) can sit without touching it.

Each drawing has the city's signature landmark in the middle, one or two secondary landmarks and a
faint skyline behind them. Run: python3 tools/city_art.py www/js/city-art.js"""
import json, math, re, sys, subprocess, os
sys.path.insert(0, os.path.dirname(__file__))
from art_lib import *

A = {}


def city(cid, main, *rest):
    """city(id, main[, detail...][, back]): with two or more extra layers the last one is the faint background."""
    if len(rest) >= 2:
        detail, back = P(*rest[:-1]), rest[-1]
    else:
        detail, back = (rest[0] if rest else ''), ''
    A[cid] = svg(main, detail, back)


# ------------------------------------------------------------------ Türkiye
def hagia_sophia(cx, base=G, s=1.0):
    w = 120 * s
    out = [box(cx - w / 2, base - 18 * s, cx + w / 2, base),
           box(cx - w * 0.33, base - 26 * s, cx + w * 0.33, base - 18 * s),
           dome(cx - w * 0.33, base - 26 * s, 22 * s, 8 * s), dome(cx + w * 0.33, base - 26 * s, 22 * s, 8 * s),
           rect(cx - 22 * s, base - 31 * s, 44 * s, 5 * s), ribbed_dome(cx, base - 31 * s, 44 * s, 18 * s, 6),
           finial(cx, base - 49 * s, 4)]
    for mx in (cx - w / 2 - 6 * s, cx + w / 2 + 6 * s):
        out.append(minaret(mx, 70 * s, 4.5 * s, base, 2))
    return P(*out)


def blue_mosque(cx, base=G, s=1.0):
    out = [box(cx - 50 * s, base - 16 * s, cx + 50 * s, base),
           dome(cx - 32 * s, base - 16 * s, 20 * s, 7 * s), dome(cx + 32 * s, base - 16 * s, 20 * s, 7 * s),
           dome(cx - 14 * s, base - 22 * s, 18 * s, 6 * s), dome(cx + 14 * s, base - 22 * s, 18 * s, 6 * s),
           box(cx - 24 * s, base - 24 * s, cx + 24 * s, base - 16 * s), dome(cx, base - 24 * s, 40 * s, 17 * s),
           crescent_finial(cx, base - 41 * s, 4), arcade(cx - 46 * s, cx + 46 * s, base, 9 * s, 9)]
    for mx, h in [(-62, 66), (-54, 58), (54, 58), (62, 66)]:
        out.append(minaret(cx + mx * s, h * s, 3.6 * s, base, 3 if abs(mx) > 58 else 2))
    return P(*out)


def galata(cx, base=G, h=62):
    return P(box(cx - 8, base - h + 14, cx + 8, base), hline(cx - 10, cx + 10, base - h + 14), hline(cx - 10, cx + 10, base - h + 18),
             spire(cx, base - h + 14, 20, 16), vlines([cx - 4, cx, cx + 4], base - h + 20, base - h + 26), windows(cx - 4, base - h + 32, 2, 4, 6, 9, 2, 4), door(cx - 3, 6, base, 9))


city('istanbul',
     P(hagia_sophia(300), galata(470, h=66)),
     P(blue_mosque(150, s=0.62), water(400, 560, G), boat(512, G - 2, 22), boat(402, G - 2, 18, sail=False), line(410, G - 6, 410, G - 12), hline(408, 414, G - 12)),
     back_skyline('arab', 60, 560, 11, 66, 76, skip=[(220, 380), (90, 210), (455, 485)]))


def clock_tower_izmir(cx, base=G):
    return P(rect(cx - 12, base - 6, 24, 6), box(cx - 9, base - 32, cx + 9, base - 6), arcade(cx - 9, cx + 9, base - 6, 10, 2),
             hline(cx - 11, cx + 11, base - 32), box(cx - 7, base - 46, cx + 7, base - 32), circle(cx, base - 39, 4.5), line(cx, base - 39, cx, base - 42), line(cx, base - 39, cx + 2, base - 39),
             hline(cx - 9, cx + 9, base - 46), box(cx - 5, base - 56, cx + 5, base - 46), arcade(cx - 5, cx + 5, base - 46, 7, 1), dome(cx, base - 56, 10, 5), finial(cx, base - 62, 3))


city('izmir',
     P(clock_tower_izmir(300), palm(250, 40), palm(352, 46, lean=-4)),
     P(water(380, 560, G), boat(470, G - 2, 30), f'M120 {G} V52 H180 V{G}', windows(126, 58, 5, 3, 11, 9, 4, 5), hline(116, 184, 52), line(150, 52, 150, 44), f'M80 {G} V62 H110 V{G}'),
     back_skyline('modern', 60, 230, 21, 60, 72))


def anitkabir(cx, base=G):
    return P(stairs(cx - 90, cx + 90, base, 3, 2.5, 6), box(cx - 70, base - 30, cx + 70, base - 7), hline(cx - 74, cx + 74, base - 30), hline(cx - 74, cx + 74, base - 34),
             vlines(frange(cx - 64, cx + 64, 8), base - 30, base - 9), box(cx - 54, base - 40, cx + 54, base - 34))


city('ankara',
     P(anitkabir(300), box(470, 6, 478, G), spire(474, 6, 8, 4), box(466, 18, 482, 26), poly([(462, 30), (474, 22), (486, 30)])),
     P(box(110, 54, 150, G), hline(104, 156, 54), dome(130, 54, 20, 6), crescent_finial(130, 46, 4), minaret(98, 48, 3.5), minaret(162, 48, 3.5), ' '.join(rect(184 + i * 7, 66, 5, 22) for i in range(3))),
     back_skyline('modern', 40, 560, 31, 62, 74, skip=[(200, 400), (455, 495), (90, 170)]))

city('antalya',
     P(box(286, 20, 314, G), vlines(frange(290, 310, 5), 24, G - 4), hline(282, 318, 20), hline(282, 318, 24), box(290, 12, 310, 20), dome(300, 12, 18, 6), finial(300, 4, 3),
       door(228, 16, G, 30), door(250, 16, G, 30), door(206, 16, G, 30), box(198, 50, 274, G), hline(194, 278, 50), box(200, 42, 212, 50), box(262, 42, 274, 50)),
     P(palm(160, 44), palm(345, 40), palm(370, 46, lean=-5), water(400, 560, G), boat(440, G - 2, 30), mountain([(400, G - 6), (450, 40), (480, 56), (520, 30), (560, G - 6)], snow=[(520, 30)])),
     back_skyline('euro', 60, 190, 41, 64, 74))


def balloon(cx, cy, r):
    return P(f'M{f(cx - r)} {f(cy)} C{f(cx - r)} {f(cy - r * 1.4)} {f(cx + r)} {f(cy - r * 1.4)} {f(cx + r)} {f(cy)} Q{f(cx + r * 0.7)} {f(cy + r * 0.9)} {f(cx + r * 0.28)} {f(cy + r * 1.2)} H{f(cx - r * 0.28)} Q{f(cx - r * 0.7)} {f(cy + r * 0.9)} {f(cx - r)} {f(cy)}',
             f'M{f(cx)} {f(cy - r * 1.05)} Q{f(cx - r * 0.5)} {f(cy)} {f(cx - r * 0.28)} {f(cy + r * 1.2)} M{f(cx)} {f(cy - r * 1.05)} Q{f(cx + r * 0.5)} {f(cy)} {f(cx + r * 0.28)} {f(cy + r * 1.2)}',
             line(cx - r * 0.28, cy + r * 1.2, cx - r * 0.24, cy + r * 1.6), line(cx + r * 0.28, cy + r * 1.2, cx + r * 0.24, cy + r * 1.6), rect(cx - r * 0.26, cy + r * 1.6, r * 0.52, r * 0.4))


def fairy_chimney(cx, h, w=18, base=G):
    t = base - h
    return P(f'M{f(cx - w / 2)} {f(base)} Q{f(cx - w * 0.3)} {f(t + h * 0.4)} {f(cx - w * 0.22)} {f(t + 8)} M{f(cx + w / 2)} {f(base)} Q{f(cx + w * 0.3)} {f(t + h * 0.4)} {f(cx + w * 0.22)} {f(t + 8)}',
             f'M{f(cx - w * 0.36)} {f(t + 8)} Q{f(cx)} {f(t - 4)} {f(cx + w * 0.36)} {f(t + 8)} Z', door(cx - 2, 4, t + h * 0.55, 6))


city('kapadokya',
     P(fairy_chimney(270, 46), fairy_chimney(300, 60, 22), fairy_chimney(330, 40), balloon(220, 22, 10), balloon(400, 14, 12), balloon(470, 34, 7)),
     P(balloon(130, 30, 6), balloon(520, 20, 5), fairy_chimney(160, 30, 14), fairy_chimney(440, 34, 16), fairy_chimney(470, 26, 12)),
     back_skyline('hills', 40, 560, 51, 62, 76))


def mardin_house(x, w, h, base):
    return P(box(x, base - h, x + w, base), arcade(x + 2, x + w - 2, base - 2, h * 0.55, max(1, int(w / 10)), pointed=True))


city('mardin',
     P(*[mardin_house(x, w, h, b) for x, w, h, b in [(150, 34, 14, 88), (186, 40, 16, 88), (170, 36, 14, 72), (210, 30, 14, 70), (244, 44, 16, 66), (300, 36, 14, 62), (340, 40, 16, 70), (382, 34, 14, 76), (420, 40, 14, 88), (322, 30, 12, 48)]],
       box(262, 26, 274, 50), arcade(262, 274, 40, 8, 1, pointed=True), dome(268, 26, 12, 5), finial(268, 19, 3), minaret(346, 48, 4, 54)),
     P(poly([(60, G), (140, 70), (180, 60), (250, 50), (300, 44), (360, 50), (440, 66), (540, G)]), hline(60, 140, 82)),
     '')

city('trabzon',
     P(poly([(60, G), (150, 30), (220, 18), (290, 40), (360, 26), (450, 50), (540, G)]),
       box(222, 26, 268, 40), poly([(220, 30), (240, 22), (270, 30)]), vlines([230, 240, 250, 260], 30, 40), line(222, 40, 214, 60), line(268, 40, 276, 60)),
     P(' '.join(cypress(x, h) for x, h in [(100, 22), (112, 28), (460, 26), (476, 20), (490, 30)]), water(300, 560, G), box(320, 66, 360, G), dome(340, 66, 26, 9), crescent_finial(340, 54, 3), minaret(368, 36, 3.5)),
     back_skyline('hills', 40, 560, 61, 50, 70))

# ------------------------------------------------------------------ Italy
def colosseum(cx, base=G, w=260, h=58):
    l, r = cx - w / 2, cx + w / 2
    out = []
    levels = [(base, base - h * 0.3, 14), (base - h * 0.3, base - h * 0.58, 14), (base - h * 0.58, base - h * 0.84, 14)]
    for i, (b, t, n) in enumerate(levels):
        inset = i * 6
        out.append(f'M{f(l + inset)} {f(t)} Q{f(cx)} {f(t - 10)} {f(r - inset)} {f(t)}')
        aw = (w - 2 * inset - 20) / n
        for k in range(n):
            x = l + inset + 10 + k * aw
            yb = b - (10 * (1 - ((x - cx) / (w / 2)) ** 2)) - 1
            out.append(door(x + aw * 0.18, aw * 0.64, yb, (b - t) * 0.72))
    out.append(f'M{f(l + 18)} {f(base - h)} Q{f(cx)} {f(base - h - 10)} {f(r - 18)} {f(base - h)}')
    out.append(line(l, base, l, base - h * 0.3))
    # the broken top edge on the left
    out.append(f'M{f(l + 18)} {f(base - h)} L{f(l + 30)} {f(base - h + 6)} L{f(l + 44)} {f(base - h + 3)} L{f(l + 58)} {f(base - h + 9)}')
    out.append(line(r, base, r - 18, base - h))
    return P(*out)


city('roma',
     colosseum(300),
     P(cypress(130, 40), cypress(142, 30), cypress(470, 42), cypress(484, 32), colonnade(70, 110, G, 60, 4, 1), pediment(66, 114, 60, 8)),
     P(dome(520, 66, 34, 14), finial(520, 52, 4), box(503, 66, 537, G)))


def duomo_milano(cx, base=G):
    out = [box(cx - 60, base - 36, cx + 60, base), poly([(cx - 46, base - 36), (cx, base - 56), (cx + 46, base - 36)])]
    for k in range(-5, 6):
        x = cx + k * 11
        h = 36 + (10 if abs(k) <= 3 else 4) + (6 if k == 0 else 0)
        out.append(spire(x, base - h + 4, 3.5, 12))
        out.append(line(x, base - h + 4, x, base - 36 + (0 if abs(k) == 5 else 0)))
    out.append(P(line(cx, base - 56, cx, base - 80), spire(cx, base - 66, 4, 18), finial(cx, base - 84, 2)))
    out.append(arcade(cx - 50, cx + 50, base, 22, 5, pointed=True))
    out.append(circle(cx, base - 44, 4))
    return P(*out)


city('milano',
     duomo_milano(300),
     P(skyscraper(440, 18, 22, crown='spire'), box(468, 36, 486, G), line(468, 36, 486, 30), box(120, 50, 170, G), door(135, 20, G, 26), vlines(frange(124, 166, 6), 52, 60), hline(116, 174, 50)),
     back_skyline('euro', 50, 560, 71, 60, 74, skip=[(230, 370), (110, 180), (430, 495)]))

city('napoli',
     P(poly([(330, G), (380, 46), (404, 30), (418, 33), (432, 30), (456, 46), (540, G)]), f'M410 30 Q406 20 414 14 Q422 8 418 2',
       box(150, 46, 230, G), box(144, 38, 160, 46), box(214, 38, 230, 46), box(144, 30, 160, 38), box(214, 30, 230, 38), door(180, 16, G, 22), hline(140, 234, 46)),
     P(water(240, 560, G), boat(270, G - 2, 26), boat(316, G - 2, 18, sail=False), mountain([(300, G), (340, 64), (360, G)])),
     back_skyline('euro', 50, 240, 81, 60, 76, skip=[(140, 235)]))


def duomo_firenze(cx, base=G):
    return P(box(cx - 70, base - 24, cx + 70, base), poly([(cx - 70, base - 24), (cx - 40, base - 34), (cx + 40, base - 34), (cx + 70, base - 24)]),
             box(cx - 26, base - 44, cx + 26, base - 30), circle(cx - 14, base - 37, 2), circle(cx + 14, base - 37, 2), circle(cx, base - 37, 2),
             f'M{f(cx - 26)} {f(base - 44)} Q{f(cx - 24)} {f(base - 76)} {f(cx - 5)} {f(base - 78)} M{f(cx + 26)} {f(base - 44)} Q{f(cx + 24)} {f(base - 76)} {f(cx + 5)} {f(base - 78)}',
             f'M{f(cx - 12)} {f(base - 45)} Q{f(cx - 11)} {f(base - 72)} {f(cx - 2)} {f(base - 78)} M{f(cx + 12)} {f(base - 45)} Q{f(cx + 11)} {f(base - 72)} {f(cx + 2)} {f(base - 78)}',
             box(cx - 5, base - 84, cx + 5, base - 78), spire(cx, base - 84, 7, 4), cross(cx, base - 88, 3),
             box(cx + 80, base - 70, cx + 92, base), hlines(cx + 80, cx + 92, [base - 50, base - 30]), box(cx + 79, base - 76, cx + 93, base - 70), spire(cx + 86, base - 76, 12, 6),
             arcade(cx - 66, cx + 66, base, 12, 8))


city('floransa',
     duomo_firenze(290),
     P(box(140, 50, 200, G), box(164, 14, 176, 50), box(162, 8, 178, 14), poly([(162, 8), (170, 2), (178, 8)]), vlines([166, 170, 174], 8, 14),
       arch(430, 470, G, 74), arch(470, 510, G, 74), arch(510, 550, G, 74), hline(430, 550, 74), ' '.join(rect(434 + i * 14, 62, 11, 12) for i in range(8)), cypress(90, 30), cypress(102, 22)),
     back_skyline('euro', 50, 560, 91, 66, 78, skip=[(210, 390), (135, 205), (425, 555)]))


def gondola(x, y, w=40):
    return P(f'M{f(x)} {f(y - 6)} Q{f(x + 4)} {f(y)} {f(x + 12)} {f(y)} H{f(x + w - 8)} Q{f(x + w - 2)} {f(y)} {f(x + w)} {f(y - 8)}', line(x + w - 10, y - 1, x + w - 6, y - 18), line(x, y - 6, x - 1, y - 10))


city('venedik',
     P(rect(380, 8, 14, 62), box(378, 70, 396, G), spire(387, 8, 14, 10), box(382, 14, 392, 20), finial(387, -2, 2),
       box(180, 52, 340, G), arcade(180, 340, G, 16, 12), arcade(184, 336, 66, 10, 18, pointed=True), hline(176, 344, 52), hline(176, 344, 70), vlines(frange(184, 336, 14), 54, 58),
       dome(260, 52, 30, 12), dome(222, 52, 20, 8), dome(298, 52, 20, 8)),
     P(gondola(420, G, 50), water(400, 560, G), line(450, 74, 450, G), line(470, 70, 470, G), line(500, 76, 500, G), ' '.join(rect(90 + i * 16, 60 - (i % 2) * 6, 13, 28 + (i % 2) * 6) for i in range(5))),
     back_skyline('euro', 40, 560, 101, 62, 76, skip=[(80, 175), (175, 345), (375, 400)]))

# ------------------------------------------------------------------ France & Monaco
def eiffel(cx, base=G, h=88):
    t = base - h
    lw = 66

    def half(y):  # half width of the tower at height y
        k = (base - y) / h
        return 3 + (lw / 2 - 3) * (1 - k) ** 2.2

    legs = []
    for sgn in (-1, 1):
        pts = [(cx + sgn * half(y), y) for y in frange(t + 8, base, 4)]
        legs.append('M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts))
    p1, p2 = base - h * 0.28, base - h * 0.55
    out = legs + [f'M{f(cx - half(p1) + 2)} {f(base)} Q{f(cx)} {f(base - 22)} {f(cx + half(p1) - 2)} {f(base)}',
                  hline(cx - half(p1) - 2, cx + half(p1) + 2, p1), hline(cx - half(p1) - 2, cx + half(p1) + 2, p1 - 3),
                  hline(cx - half(p2) - 1.5, cx + half(p2) + 1.5, p2), hline(cx - half(p2) - 1.5, cx + half(p2) + 1.5, p2 - 2.5),
                  box(cx - 3.5, t + 3, cx + 3.5, t + 8), line(cx, t + 3, cx, t - 4), hline(cx - 2, cx + 2, t + 1)]
    lat = []
    ys = frange(p2 - 2.5, p1 - 3, 5)
    for i, y in enumerate(ys[:-1]):
        y2 = ys[i + 1]
        lat.append(line(cx - half(y), y, cx + half(y2), y2) if i % 2 == 0 else line(cx + half(y), y, cx - half(y2), y2))
    ys = frange(t + 10, p2 - 2.5, 5)
    for i, y in enumerate(ys[:-1]):
        y2 = ys[i + 1]
        lat.append(line(cx - half(y), y, cx + half(y2), y2) if i % 2 == 0 else line(cx + half(y), y, cx - half(y2), y2))
    return P(*out, *lat)


city('paris',
     eiffel(300),
     P(door(140, 46, G, 46), box(130, 30, 196, G), hline(126, 200, 30), hline(126, 200, 36), door(146, 34, G, 36),
       f'M420 {G} V62 Q420 48 434 46 Q446 34 458 46 Q472 48 472 62 V{G}', dome(446, 46, 16, 10), finial(446, 33, 3), dome(426, 52, 10, 5), dome(466, 52, 10, 5),
       water(220, 270, G), water(330, 400, G)),
     back_skyline('euro', 40, 560, 111, 62, 74, skip=[(120, 205), (270, 330), (410, 480)]))

city('monako',
     P(box(250, 50, 350, G), dome(300, 50, 40, 14), finial(300, 36, 3), box(240, 56, 260, G), box(340, 56, 360, G), dome(250, 56, 14, 6), dome(350, 56, 14, 6), arcade(256, 344, G, 14, 6), hline(246, 354, 50)),
     P(water(60, 230, G), boat(80, G - 2, 36), boat(140, G - 2, 26), boat(190, G - 2, 20), palm(370, 34), palm(230, 30), ' '.join(rect(430 + i * 14, 56 + (i % 2) * 6, 11, 32 - (i % 2) * 6) for i in range(5))),
     back_skyline('modern', 400, 560, 121, 60, 74))


def cathedral_gothic(cx, base=G, h=80, one_spire=True):
    out = [box(cx - 30, base - 40, cx + 30, base), poly([(cx - 30, base - 40), (cx, base - 52), (cx + 30, base - 40)]), circle(cx, base - 30, 7),
           pointed_door(cx - 8, 16, base, 22), pointed_door(cx - 24, 10, base, 16), pointed_door(cx + 14, 10, base, 16)]
    out.append(P(box(cx + 16, base - 62, cx + 30, base - 40), spire(cx + 23, base - 62, 14, h - 62 + 0), finial(cx + 23, base - h, 2)))
    out.append(box(cx - 30, base - 50, cx - 16, base - 40))
    return P(*out)


city('strazburg',
     cathedral_gothic(300),
     P(*[P(box(x, G - wh, x + w, G), poly([(x - 1, G - wh), (x + w / 2, G - wh - rh), (x + w + 1, G - wh)]), vlines(frange(x + 3, x + w - 3, 5), G - wh + 2, G - 3), hlines(x, x + w, [G - wh * 0.66, G - wh * 0.33]))
         for x, w, wh, rh in [(140, 26, 24, 16), (168, 22, 20, 18), (192, 28, 26, 14), (380, 26, 22, 16), (408, 24, 26, 18), (434, 28, 20, 14)]],
       water(60, 140, G), water(460, 560, G)),
     back_skyline('euro', 40, 560, 131, 64, 76, skip=[(260, 340), (135, 225), (375, 465)]))

# ------------------------------------------------------------------ Spain & Portugal
def sagrada(cx, base=G):
    out = [box(cx - 50, base - 30, cx + 50, base), pointed_door(cx - 10, 20, base, 24)]
    for dx, h, w in [(-38, 70, 9), (-24, 80, 10), (24, 80, 10), (38, 70, 9), (0, 86, 8)]:
        x = cx + dx
        t = base - h
        out.append(f'M{f(x - w / 2)} {f(base - 30)} C{f(x - w / 2)} {f(t + h * 0.3)} {f(x - w * 0.15)} {f(t + 6)} {f(x)} {f(t)} C{f(x + w * 0.15)} {f(t + 6)} {f(x + w / 2)} {f(t + h * 0.3)} {f(x + w / 2)} {f(base - 30)}')
        out.append(circle(x, t - 2, 1.6))
        out.append(hlines(x - w * 0.3, x + w * 0.3, [t + 18, t + 26, t + 34]))
    return P(*out)


city('barcelona',
     sagrada(300),
     P(f'M120 {G} V60 Q130 50 140 58 Q150 46 160 58 Q170 52 176 62 V{G}', windows(128, 64, 3, 2, 14, 10, 6, 5),
       skyscraper(440, 16, 32, crown='flat', win=False), f'M440 32 Q448 10 456 32', palm(400, 30), palm(500, 34)),
     P(water(470, 560, G), boat(500, G - 2, 26)),
     back_skyline('euro', 40, 560, 141, 62, 76, skip=[(240, 360), (115, 180), (395, 465)]))


def puerta_alcala(cx, base=G):
    return P(box(cx - 60, base - 40, cx + 60, base), hline(cx - 64, cx + 64, base - 40), hline(cx - 64, cx + 64, base - 44),
             door(cx - 34, 16, base, 28), door(cx - 8, 16, base, 30), door(cx + 18, 16, base, 28), rect(cx - 56, base - 30, 10, 16), rect(cx + 46, base - 30, 10, 16),
             box(cx - 24, base - 56, cx + 24, base - 44), pediment(cx - 26, cx + 26, base - 56, 8), vlines([cx - 48, cx - 22, cx + 22, cx + 48], base - 40, base - 4))


city('madrid',
     puerta_alcala(300),
     P(box(130, 46, 200, G), dome(165, 46, 24, 10), finial(165, 34, 3), box(124, 40, 136, 46), box(194, 40, 206, 46), dome(130, 40, 10, 4), dome(200, 40, 10, 4),
       skyscraper(440, 18, 6, crown='flat'), skyscraper(466, 16, 14, crown='spire'), skyscraper(490, 18, 10, crown='slant')),
     P(' '.join(tree(x, 18, r=5) for x in [220, 238, 360, 380])),
     back_skyline('euro', 40, 560, 151, 62, 76, skip=[(230, 370), (120, 210), (430, 515)]))


def giralda(cx, base=G):
    return P(box(cx - 10, base - 58, cx + 10, base), windows(cx - 5, base - 50, 2, 5, 7, 9, 3, 5), box(cx - 8, base - 68, cx + 8, base - 58), arcade(cx - 8, cx + 8, base - 58, 8, 2),
             box(cx - 6, base - 74, cx + 6, base - 68), box(cx - 4, base - 80, cx + 4, base - 74), dome(cx, base - 80, 8, 3), line(cx, base - 84, cx, base - 88), circle(cx, base - 86, 1.5))


city('sevilla',
     P(giralda(270), box(180, 56, 380, G), arcade(186, 374, G, 18, 9, pointed=True), poly([(180, 56), (190, 48), (280, 48)]), spire(320, 56, 8, 12)),
     P(f'M420 {G} V64 H520 V{G}', arcade(422, 518, G, 14, 6), box(430, 52, 440, 64), box(500, 52, 510, 64), spire(435, 52, 10, 8), spire(505, 52, 10, 8), palm(130, 34), palm(150, 28)),
     back_skyline('arab', 40, 560, 161, 66, 78, skip=[(175, 385), (415, 525)]))

city('lizbon',
     P(box(160, 40, 200, G), hline(156, 204, 40), vlines(frange(160, 200, 5), 34, 40), box(170, 18, 190, 34), hline(168, 192, 18), dome(180, 18, 12, 5), door(174, 12, G, 22), windows(166, 46, 3, 2, 10, 12, 3, 5),
       suspension(260, 560, 62, 60, 22, 0.9, 14)),
     P(water(200, 560, G), line(60, 76, 120, 70), line(80, 82, 130, 70), box(100, 70, 130, 82), line(98, 82, 132, 82), circle(106, 84, 2), circle(124, 84, 2)),
     back_skyline('euro', 40, 160, 171, 60, 76))

city('porto',
     P(f'M180 {G} Q300 18 420 {G}', hline(160, 440, 38), hline(160, 440, 42), line(200, 42, 200, 64), line(400, 42, 400, 64), vlines(frange(220, 380, 16), 42, 38 + 0), ' '.join(line(x, 42, x, 26 + 0.003 * (x - 300) ** 2 + 14) for x in frange(236, 364, 16)),
       box(460, 30, 476, G), box(462, 22, 474, 30), dome(468, 22, 12, 6), finial(468, 15, 3)),
     P(water(60, 560, G), boat(100, G - 2, 34), boat(530, G - 2, 22), ' '.join(rect(484 + i * 13, 56 + (i % 2) * 5, 10, 32 - (i % 2) * 5) for i in range(5)), ' '.join(rect(70 + i * 13, 60 - (i % 3) * 4, 10, 28 + (i % 3) * 4) for i in range(7))),
     '')

# ------------------------------------------------------------------ UK & Ireland
def big_ben(cx, base=G):
    t = base - 84
    return P(box(cx - 8, base - 56, cx + 8, base), windows(cx - 4, base - 50, 2, 6, 6, 8, 2.5, 5), box(cx - 9, base - 68, cx + 9, base - 56), circle(cx, base - 62, 5),
             line(cx, base - 62, cx, base - 65.5), line(cx, base - 62, cx + 2.5, base - 62), box(cx - 7, base - 72, cx + 7, base - 68), spire(cx, base - 72, 14, 10), line(cx, t + 2, cx, t - 2),
             spire(cx - 8, base - 72, 3, 5), spire(cx + 8, base - 72, 3, 5))


city('londra',
     P(big_ben(250), box(258, 50, 330, G), vlines(frange(262, 326, 6), 54, G - 4), poly([(258, 50), (266, 44), (322, 44), (330, 50)]), spire(282, 44, 3, 6), spire(306, 44, 3, 6),
       ferris(450, 46, 32, 16)),
     P(water(340, 560, G), box(130, 50, 190, G), dome(160, 50, 28, 14), finial(160, 34, 3), box(124, 56, 136, G), box(184, 56, 196, G), spire(130, 56, 8, 6), spire(190, 56, 8, 6)),
     back_skyline('modern', 40, 240, 181, 64, 76, skip=[(120, 200)]))

city('manchester',
     P(box(250, 34, 330, G), vlines(frange(256, 324, 8), 38, G - 4), hlines(250, 330, [46, 60, 74]), box(282, 6, 298, 34), windows(286, 10, 2, 3, 6, 7, 2, 4), spire(290, 6, 16, 4),
       f'M380 {G} Q420 20 470 {G} M392 70 Q420 34 456 70', vlines(frange(398, 448, 10), 62, G)),
     P(' '.join(P(box(x, 58, x + 22, G), vlines([x + 6, x + 11, x + 16], 62, G - 4), line(x + 18, 58, x + 18, 40)) for x in [120, 150, 180]), water(60, 200, G)),
     back_skyline('euro', 40, 560, 191, 64, 76, skip=[(110, 210), (245, 335), (375, 475)]))

city('edinburgh',
     P(poly([(160, G), (210, 58), (260, 52), (380, 54), (430, G)]), box(220, 38, 360, 54), vlines(frange(228, 352, 8), 42, 50), hline(216, 364, 38),
       box(240, 26, 262, 38), box(300, 22, 330, 38), vlines([302, 306, 310, 314, 318, 322, 326], 18, 22), vlines([242, 246, 250, 254, 258], 22, 26), box(340, 30, 352, 38), spire(346, 30, 12, 6)),
     P(box(470, 30, 482, G), spire(476, 30, 18, 26), spire(468, 46, 6, 10), spire(484, 46, 6, 10), mountain([(60, G), (100, 62), (130, 70), (160, G)])),
     back_skyline('euro', 40, 560, 201, 66, 78, skip=[(155, 435), (460, 490)]))

city('dublin',
     P(f'M180 {G} Q260 54 340 {G}', hline(170, 350, 74), vlines(frange(190, 330, 10), 66, 74), f'M190 74 Q260 52 330 74', line(470, G, 472, 4), line(476, G, 472, 4), hline(469, 475, 70)),
     P(water(60, 560, G), box(380, 50, 450, G), dome(415, 50, 22, 10), colonnade(386, 444, 74, 56, 6, 1), boat(90, G - 2, 30)),
     back_skyline('euro', 40, 560, 211, 64, 76, skip=[(170, 350), (375, 480)]))

# ------------------------------------------------------------------ Central & Northern Europe
city('amsterdam',
     P(*[bell_gable(x, w, h) if i % 2 == 0 else step_gable(x, w, h) for i, (x, w, h) in enumerate([(170, 22, 46), (194, 20, 52), (216, 24, 44), (242, 20, 56), (264, 24, 48), (290, 20, 54), (312, 24, 46), (338, 22, 50), (362, 20, 44)])]),
     P(water(60, 560, G), arch(390, 450, G, 72), hline(386, 454, 72), line(400, 72, 400, 66), line(440, 72, 440, 66), boat(470, G - 1, 30, sail=False),
       f'M80 {G} V54 Q86 46 92 54 V{G}', spire(86, 46, 8, 22), ' '.join(P(circle(x, G - 3, 2.6), line(x, G - 3, x + 7, G - 3), circle(x + 9, G - 3, 2.6), line(x + 3, G - 9, x + 7, G - 3)) for x in [500, 524])),
     back_skyline('euro', 40, 560, 221, 62, 76, skip=[(165, 390)]))

city('zaanseschans',
     P(windmill(220, 36, blade=22, angle=15), windmill(320, 42, blade=26, angle=40), windmill(420, 32, blade=20, angle=5)),
     P(water(60, 560, G), *[gable_house(x, 20, 12, 10) for x in [100, 130, 470, 500]], f'M60 80 Q300 76 540 80'),
     '')

city('rotterdam',
     P(suspension(140, 360, 66, 0, 66, 0, 1).split(' M')[0], line(150, 66, 360, 66), poly([(240, 66), (262, 6), (268, 6), (250, 66)]), *[line(265, 6 + i * 6, 150 + i * 10, 66) for i in range(9)],
       f'M400 {G} V52 L430 30 L460 52 V{G}', ' '.join(rect(406 + i * 10, 56, 7, 7) for i in range(5)), skyscraper(480, 18, 20, crown='flat'), skyscraper(500, 14, 34, crown='flat')),
     P(water(60, 400, G), hline(150, 360, 68), boat(80, G - 2, 30, sail=False)),
     back_skyline('modern', 380, 560, 231, 64, 76, skip=[(395, 520)]))


def brandenburg(cx, base=G):
    return P(colonnade(cx - 64, cx + 64, base, base - 44, 12, 2), box(cx - 70, base - 54, cx + 70, base - 44), hline(cx - 72, cx + 72, base - 54),
             box(cx - 30, base - 62, cx + 30, base - 54), f'M{f(cx - 10)} {f(base - 62)} L{f(cx - 6)} {f(base - 72)} L{f(cx + 6)} {f(base - 72)} L{f(cx + 10)} {f(base - 62)}', circle(cx, base - 76, 3), line(cx, base - 79, cx, base - 82))


city('berlin',
     brandenburg(300),
     P(line(470, G, 470, 32), circle(470, 24, 8), line(470, 16, 470, 2), hline(466, 474, 34), box(120, 50, 180, G), dome(150, 50, 30, 14), box(140, 30, 160, 36), hline(116, 184, 50)),
     back_skyline('modern', 40, 560, 241, 64, 76, skip=[(220, 380), (115, 185), (455, 485)]))


def frauenkirche(cx, base=G):
    out = []
    for x in (cx - 16, cx + 16):
        out.append(P(box(x - 9, base - 58, x + 9, base), windows(x - 4, base - 50, 2, 5, 6, 9, 2.5, 4), f'M{f(x - 9)} {f(base - 58)} Q{f(x - 9)} {f(base - 74)} {f(x)} {f(base - 76)} Q{f(x + 9)} {f(base - 74)} {f(x + 9)} {f(base - 58)}', finial(x, base - 76, 3)))
    out.append(box(cx - 44, base - 34, cx + 44, base))
    out.append(poly([(cx - 44, base - 34), (cx - 25, base - 44), (cx + 25, base - 44), (cx + 44, base - 34)]))
    out.append(pointed_door(cx - 5, 10, base, 18))
    return P(*out)


city('munih',
     frauenkirche(290),
     P(box(130, 40, 190, G), pointed_door(152, 16, G, 24), box(154, 14, 166, 40), spire(160, 14, 12, 8), vlines(frange(136, 184, 8), 44, 56), hline(126, 194, 40), poly([(130, 40), (160, 30), (190, 40)]),
       f'M400 {G} Q430 50 460 {G} M410 {G} Q430 60 450 {G}', f'M470 {G} Q490 56 510 {G}', ' '.join(tree(x, 18, r=5) for x in [360, 376, 528])),
     back_skyline('euro', 40, 560, 251, 62, 76, skip=[(125, 195), (230, 350)]))

city('hamburg',
     P(f'M200 {G} V60 L220 40 L260 52 L300 34 L340 52 L380 40 L400 60 V{G}', f'M220 40 Q260 30 300 34 Q340 30 380 40', windows(212, 64, 12, 2, 15, 10, 8, 5),
       box(430, 34, 444, G), spire(437, 34, 14, 30)),
     P(water(60, 560, G), *[P(box(x, 74, x + 12, G - 4), box(x - 2, 70, x + 14, 74)) for x in [90, 108, 126]], line(470, G - 4, 470, 30), line(470, 30, 520, 30), line(510, 30, 510, 40),
       boat(140, G - 2, 34, sail=False), rect(500, 40, 16, 10)),
     back_skyline('euro', 40, 560, 261, 64, 76, skip=[(195, 405), (425, 450)]))


def tyn_church(cx, base=G):
    out = [box(cx - 30, base - 30, cx + 30, base), pointed_door(cx - 6, 12, base, 18)]
    for x in (cx - 16, cx + 16):
        out.append(P(box(x - 7, base - 52, x + 7, base - 30), spire(x, base - 52, 14, 26)))
        for dx in (-7, 7):
            out.append(spire(x + dx, base - 52, 4, 10))
        out.append(spire(x, base - 66, 6, 8))
    return P(*out)


city('prag',
     P(tyn_church(400), f'M80 {G} ' + ' '.join(arch(90 + i * 40, 130 + i * 40, G, 66) for i in range(5)), hline(86, 294, 66), hline(86, 294, 63), box(70, 40, 92, 66), spire(81, 40, 22, 18), box(292, 46, 310, 66), spire(301, 46, 18, 14)),
     P(water(60, 330, G), ' '.join(line(110 + i * 40, 66, 110 + i * 40, 58) for i in range(5)), box(470, 42, 530, G), box(492, 22, 508, 42), spire(500, 22, 16, 10)),
     back_skyline('euro', 330, 560, 271, 62, 76, skip=[(365, 435), (465, 535)]))

city('viyana',
     P(ferris(160, 48, 36, 15), box(278, 36, 322, G), poly([(278, 36), (300, 26), (322, 36)]), box(290, 12, 310, 36), spire(300, 12, 20, 12), finial(300, 0, 2), pointed_door(292, 16, G, 22),
       f'M322 {G} V48 L370 48 V{G}', poly([(322, 48), (346, 34), (370, 48)]), vlines(frange(330, 362, 8), 34 + 8, 48)),
     P(box(420, 52, 500, G), dome(460, 52, 30, 14), finial(460, 36, 3), colonnade(424, 496, G, 60, 7, 1), box(410, 58, 424, G), box(496, 58, 510, G)),
     back_skyline('euro', 40, 560, 281, 64, 76, skip=[(120, 200), (270, 375), (405, 515)]))


def parliament_bp(cx, base=G):
    out = [box(cx - 110, base - 22, cx + 110, base), vlines(frange(cx - 104, cx + 104, 6), base - 20, base - 4), hline(cx - 112, cx + 112, base - 22),
           box(cx - 18, base - 34, cx + 18, base - 22), f'M{f(cx - 18)} {f(base - 34)} Q{f(cx - 16)} {f(base - 58)} {f(cx)} {f(base - 62)} Q{f(cx + 16)} {f(base - 58)} {f(cx + 18)} {f(base - 34)}',
           line(cx, base - 62, cx, base - 74), spire(cx, base - 62, 6, 14)]
    for dx in (-90, -50, 50, 90):
        out.append(P(box(cx + dx - 6, base - 34, cx + dx + 6, base - 22), spire(cx + dx, base - 34, 12, 12)))
    for dx in (-110, 110):
        out.append(P(box(cx + dx - 4, base - 40, cx + dx + 4, base - 22), spire(cx + dx, base - 40, 8, 10)))
    return P(*out)


city('budapeste',
     parliament_bp(300),
     P(water(60, 560, G), suspension(430, 570, 74, 20, 52, 0.7, 8)),
     back_skyline('hills', 40, 560, 291, 60, 72))

city('kopenhag',
     P(*[gable_house(x, w, h, r) for x, w, h, r in [(150, 24, 30, 14), (176, 22, 34, 12), (200, 26, 28, 16), (228, 22, 36, 12), (252, 26, 30, 14), (280, 22, 34, 14), (304, 26, 30, 12)]],
       box(380, 40, 396, G), f'M380 40 Q388 6 396 40', f'M384 30 Q392 20 388 12 Q392 20 392 30', finial(388, 8, 3)),
     P(water(60, 560, G), boat(140, G - 2, 26), boat(340, G - 1, 30, sail=False), f'M450 {G} Q458 72 466 74 Q470 64 478 66 Q480 74 486 {G}', circle(472, 62, 4)),
     back_skyline('euro', 40, 560, 301, 64, 76, skip=[(145, 335), (375, 400)]))

city('stockholm',
     P(box(220, 48, 360, G), vlines(frange(226, 354, 8), 52, G - 4), hline(216, 364, 48), box(320, 10, 344, 48), windows(325, 16, 2, 4, 9, 7, 3, 4), box(318, 6, 346, 10), spire(332, 6, 10, 2),
       ' '.join(line(x, 6, x, 0) for x in [326, 332, 338]), circle(332, -1, 1.5)),
     P(water(60, 560, G), boat(420, G - 2, 30), boat(470, G - 2, 22), *[gable_house(x, 18, 26, 10) for x in [110, 130, 150, 170]], box(130, 30, 140, 62)),
     back_skyline('euro', 40, 560, 311, 62, 76, skip=[(105, 365)]))

city('oslo',
     P(poly([(160, G), (260, 44), (300, 40), (380, 54), (470, G)]), line(260, 44, 286, G), line(380, 54, 360, G), box(300, 26, 334, 40 + 4), vlines(frange(304, 330, 6), 28, 40),
       line(200, 72, 260, 50), line(220, 80, 270, 58), line(390, 62, 440, 80)),
     P(water(60, 560, G), boat(500, G - 2, 26), box(90, 46, 140, G), box(100, 30, 112, 46), box(118, 30, 130, 46), spire(106, 30, 12, 6), spire(124, 30, 12, 6)),
     back_skyline('hills', 40, 560, 321, 54, 70))

city('reykjavik',
     P(f'M300 4 L292 24 V{G} M300 4 L308 24 V{G}', hline(292, 308, 24), *[P(f'M{300 - 10 - i * 10} {G} V{30 + i * 9}', f'M{300 + 10 + i * 10} {G} V{30 + i * 9}', hline(300 - 10 - i * 10, 300 - i * 10, 30 + i * 9), hline(300 + i * 10, 300 + 10 + i * 10, 30 + i * 9)) for i in range(4)],
       rect(296, 34, 8, 10), pointed_door(296, 8, G, 14)),
     P(mountain([(60, G), (120, 52), (150, 62), (200, 42), (250, G)], snow=[(200, 42)]), mountain([(360, G), (430, 46), (470, 58), (540, G)], snow=[(430, 46)]), water(380, 560, G)),
     '')

city('bruksel',
     P(*[circle(x, y, 8) for x, y in [(300, 12), (268, 30), (332, 30), (300, 46), (268, 62), (332, 62), (300, 78)]],
       line(300, 20, 300, 38), line(300, 54, 300, 70), line(275, 34, 293, 42), line(325, 34, 307, 42), line(275, 58, 293, 50), line(325, 58, 307, 50), line(268, 38, 268, 54), line(332, 38, 332, 54), line(276, 66, 292, 74), line(324, 66, 308, 74), line(286, G, 300, 86), line(314, G, 300, 86)),
     P(box(120, 40, 200, G), pointed_door(152, 16, G, 22), box(152, 8, 168, 40), spire(160, 8, 14, 8), finial(160, 0, 2), vlines(frange(126, 196, 8), 46, 60), step_gable(420, 26, 40), step_gable(448, 24, 46), step_gable(474, 26, 38)),
     back_skyline('euro', 40, 560, 341, 64, 76, skip=[(115, 205), (255, 345), (415, 505)]))

city('zurih',
     P(box(260, 34, 280, G), box(320, 34, 340, G), f'M258 34 Q270 18 282 34 M318 34 Q330 18 342 34', finial(270, 24, 4), finial(330, 24, 4), box(280, 50, 320, G), pointed_door(292, 16, G, 22), circle(300, 44, 4)),
     P(mountain([(60, 70), (130, 34), (170, 50), (220, 26), (250, 50)], snow=[(130, 34), (220, 26)]), mountain([(350, 50), (400, 22), (440, 44), (490, 30), (540, 60)], snow=[(400, 22), (490, 30)]), water(60, 250, G), water(350, 560, G), boat(420, G - 2, 24)),
     '')

city('varsova',
     P(box(250, 60, 350, G), box(276, 40, 324, 60), box(288, 22, 312, 40), box(294, 10, 306, 22), spire(300, 10, 8, 10), vlines(frange(256, 344, 8), 64, G - 4), vlines(frange(280, 320, 6), 44, 56), vlines(frange(291, 309, 5), 26, 36),
       box(232, 70, 250, G), box(350, 70, 368, G), spire(241, 70, 8, 8), spire(359, 70, 8, 8)),
     P(*[gable_house(x, 18, 26, 10) for x in [110, 130, 150, 170]], line(450, G, 450, 50), circle(450, 46, 3), box(446, 50, 454, 54)),
     back_skyline('modern', 40, 560, 351, 64, 76, skip=[(105, 195), (225, 375), (440, 460)]))

city('krakow',
     P(box(250, 44, 330, G), pointed_door(282, 16, G, 24), box(254, 26, 272, 44), spire(263, 26, 18, 18), box(306, 34, 324, 44), dome(315, 34, 16, 8), finial(315, 24, 3), spire(263, 8, 6, 6), vlines(frange(278, 326, 8), 50, 60)),
     P(box(380, 64, 520, G), arcade(384, 516, G, 14, 10), hline(376, 524, 64), vlines(frange(390, 510, 12), 58, 64), box(100, 46, 150, G), poly([(100, 46), (125, 26), (150, 46)]), box(160, 56, 200, G), dome(180, 56, 20, 8)),
     back_skyline('euro', 40, 560, 361, 62, 76, skip=[(95, 205), (245, 335), (375, 525)]))

city('dubrovnik',
     P(poly([(120, G), (120, 58), (480, 58), (480, G)]), vlines(frange(124, 476, 6), 54, 58), box(160, 40, 186, 58), vlines(frange(160, 186, 5), 36, 40), box(420, 36, 452, 58), vlines(frange(420, 452, 5), 32, 36),
       f'M290 58 V36 Q300 24 310 36 V58', dome(300, 32, 10, 5), *[gable_house(x, 18, 10, 7, base=58) for x in [200, 222, 244, 330, 352, 374]]),
     P(water(60, 560, G), boat(500, G - 2, 30), boat(80, G - 2, 22)),
     back_skyline('hills', 40, 560, 371, 44, 58))

# ------------------------------------------------------------------ Greece
def parthenon(cx, base=G, w=160):
    return P(stairs(cx - w / 2 - 6, cx + w / 2 + 6, base, 3, 2.2, 2), colonnade(cx - w / 2, cx + w / 2, base - 6, base - 36, 12, 1), box(cx - w / 2 - 2, base - 44, cx + w / 2 + 2, base - 36),
             pediment(cx - w / 2 - 4, cx + w / 2 + 4, base - 44, 10), ' '.join(line(cx - w / 2 + 8 + i * 12, base - 54 + 1, cx - w / 2 + 8 + i * 12, base - 62 + 1) for i in range(0)))


city('atina',
     P(parthenon(300, 52, 150), poly([(150, G), (180, 52), (420, 52), (450, G)])),
     P(f'M60 {G} Q110 70 150 {G}', f'M450 {G} Q500 66 540 {G}', cypress(470, 22), cypress(484, 16), cypress(120, 18)),
     back_skyline('euro', 40, 560, 381, 70, 80, skip=[(145, 455)]))


def cyc_church(cx, base, s=1):
    return P(box(cx - 12 * s, base - 16 * s, cx + 12 * s, base), box(cx - 7 * s, base - 22 * s, cx + 7 * s, base - 16 * s), dome(cx, base - 22 * s, 14 * s, 8 * s), cross(cx, base - 32 * s, 4 * s), door(cx - 3 * s, 6 * s, base, 9 * s))


city('santorini',
     P(f'M60 {G} Q200 54 300 50 Q420 46 540 {G}', cyc_church(280, 50), cyc_church(380, 50, 0.8), *[P(box(x, y - 10, x + 14, y), door(x + 4, 5, y, 6)) for x, y in [(160, 68), (178, 62), (200, 58), (222, 56), (244, 54), (320, 52), (342, 52), (406, 52), (428, 54), (450, 58)]],
       box(470, 46, 482, 62), arcade(470, 482, 54, 6, 1), cross(476, 46, 4)),
     P(water(60, 560, G), boat(110, G - 2, 30), line(120, 74, 150, 72)),
     '')

city('mikonos',
     P(windmill(220, 30, blade=18, angle=25), windmill(260, 34, blade=20, angle=55), windmill(300, 30, blade=18, angle=10),
       *[P(box(x, G - h, x + w, G), door(x + w / 2 - 2, 4, G, 6), rect(x + 2, G - h + 4, 3, 3)) for x, w, h in [(360, 22, 16), (384, 18, 22), (404, 24, 14), (430, 20, 20)]], cyc_church(480, G, 0.9)),
     P(water(60, 200, G), boat(80, G - 2, 30), boat(140, G - 2, 20, sail=False), f'M200 {G} Q300 70 520 {G}'),
     '')

# ------------------------------------------------------------------ Egypt & Morocco
city('kahire',
     P(poly([(150, G), (220, 26), (290, G)]), poly([(260, G), (320, 36), (380, G)]), poly([(360, G), (400, 54), (440, G)]), line(220, 26, 236, G), line(320, 36, 334, G), line(400, 54, 408, G),
       f'M470 {G} V64 Q474 58 478 60 L482 50 Q488 46 492 52 V{G}', line(486, 70, 486, 64)),
     P(*[P(line(x, G, x, G - 10), f'M{x - 5} {G - 10} Q{x} {G - 16} {x + 5} {G - 10}') for x in []], palm(110, 30), palm(124, 24), palm(500, 30, lean=-3), f'M60 {G} Q300 82 540 {G}',
       minaret(530, 52, 4)),
     back_skyline('arab', 40, 140, 391, 70, 80))

city('luksor',
     P(*[P(box(x - 6, 30, x + 6, G), f'M{x - 9} 30 Q{x - 10} 22 {x - 4} 20 H{x + 4} Q{x + 10} 22 {x + 9} 30 Z', hlines(x - 6, x + 6, [44, 58, 72])) for x in frange(200, 400, 25)], hline(190, 410, 20), hline(190, 410, 16),
       line(450, G, 454, 10), line(462, G, 458, 10), poly([(454, 10), (456, 4), (458, 10)])),
     P(water(60, 180, G), boat(80, G - 2, 34), palm(500, 30), palm(520, 24), f'M410 {G} Q470 72 540 {G}'),
     '')

city('iskenderiye',
     P(poly([(220, G), (240, 20), (360, 20), (380, G)]), f'M240 20 Q300 0 360 20', vlines(frange(250, 350, 10), 30, G - 4), hlines(230, 370, [50, 70]),
       box(450, 24, 470, G), box(452, 14, 468, 24), box(456, 6, 464, 14), line(460, 6, 460, 0), windows(455, 30, 2, 5, 8, 10, 2.5, 4)),
     P(water(60, 560, G), boat(110, G - 2, 30), boat(160, G - 2, 20, sail=False), f'M380 {G} Q420 82 450 {G}'),
     back_skyline('arab', 40, 560, 401, 66, 78, skip=[(215, 385), (445, 475)]))


def koutoubia(cx, base=G):
    return P(box(cx - 12, base - 66, cx + 12, base), pointed_door(cx - 5, 10, base - 44, 12), pointed_door(cx - 5, 10, base - 20, 12), rect(cx - 8, base - 60, 16, 6),
             hline(cx - 14, cx + 14, base - 66), vlines(frange(cx - 12, cx + 12, 4), base - 69, base - 66), box(cx - 5, base - 78, cx + 5, base - 66), dome(cx, base - 78, 10, 4),
             finial(cx, base - 82, 4), circle(cx, base - 84, 1.4))


city('marakes',
     P(koutoubia(300), box(330, 60, 420, G), arcade(334, 416, G, 18, 5, pointed=True), hline(326, 424, 60)),
     P(palm(200, 40), palm(230, 32), palm(470, 36), palm(500, 28), mountain([(60, 70), (120, 46), (160, 60), (220, 40), (270, 68)], snow=[(120, 46), (220, 40)]), box(100, 70, 180, G), vlines(frange(104, 176, 6), 66, 70)),
     back_skyline('arab', 40, 560, 411, 70, 80, skip=[(280, 430), (190, 240), (460, 510)]))

city('kazablanka',
     P(box(286, 4, 314, G), pointed_door(294, 12, G, 18), windows(292, 26, 3, 5, 6, 9, 2.5, 5), hline(284, 316, 4), box(292, -4, 308, 4), dome(300, -4, 12, 4), finial(300, -8, 3),
       box(160, 54, 286, G), arcade(166, 280, G, 18, 8, pointed=True), hline(156, 290, 54), box(314, 54, 440, G), arcade(320, 434, G, 18, 8, pointed=True), hline(310, 444, 54)),
     P(water(60, 560, G), boat(480, G - 2, 30), palm(120, 30), palm(470, 26)),
     '')

city('fes',
     P(box(220, 30, 380, G), door(270, 60, G, 52), door(240, 20, G, 32), door(340, 20, G, 32), hline(216, 384, 30), vlines(frange(222, 378, 6), 24, 30), pointed_door(284, 32, G, 40), ' '.join(rect(224 + i * 16, 36, 8, 8) for i in range(10))),
     P(minaret(160, 60, 7, cap='square'), *[box(x, G - h, x + w, G) for x, w, h in [(100, 20, 18), (124, 26, 24), (180, 30, 20), (400, 24, 22), (428, 30, 16), (462, 22, 26)]], minaret(500, 52, 6, cap='square')),
     back_skyline('arab', 40, 560, 421, 60, 76, skip=[(215, 385)]))

# ------------------------------------------------------------------ India
def taj(cx, base=G):
    out = [stairs(cx - 120, cx + 120, base, 2, 2.5, 4), box(cx - 54, base - 36, cx + 54, base - 5), pointed_door(cx - 14, 28, base - 5, 28), pointed_door(cx - 46, 14, base - 5, 14), pointed_door(cx + 32, 14, base - 5, 14),
           pointed_door(cx - 46, 14, base - 21, 12), pointed_door(cx + 32, 14, base - 21, 12), box(cx - 22, base - 44, cx + 22, base - 36), onion(cx, base - 44, 40, 34), finial(cx, base - 78, 5)]
    for dx in (-38, 38):
        out.append(P(box(cx + dx - 6, base - 46, cx + dx + 6, base - 36), onion(cx + dx, base - 46, 11, 10), finial(cx + dx, base - 56, 3)))
    for dx in (-100, 100):
        out.append(minaret(cx + dx, 66, 5, base - 5, 3))
    return P(*out)


city('agra', taj(300),
     P(water(170, 430, G), cypress(140, 22), cypress(152, 18), cypress(448, 22), cypress(460, 18)),
     '')

city('yenidelhi',
     P(box(250, 20, 350, G), door(282, 36, G, 52), hline(246, 354, 20), box(256, 10, 344, 20), box(276, 4, 324, 10), vlines([258, 342], 26, G), rect(256, 30, 10, 16), rect(334, 30, 10, 16)),
     P(f'M110 {G} V50 L118 30 L126 50 V{G}', minaret(118, 74, 9, cap='cone'), box(400, 50, 500, G), onion(450, 50, 34, 22), onion(420, 50, 14, 10), onion(480, 50, 14, 10), pointed_door(440, 20, G, 24), minaret(396, 56, 4), minaret(504, 56, 4)),
     back_skyline('arab', 40, 560, 431, 66, 78, skip=[(100, 140), (245, 355), (390, 510)]))

city('mumbai',
     P(box(250, 34, 350, G), door(280, 40, G, 44), hline(246, 354, 34), onion(300, 34, 36, 22), onion(258, 34, 12, 10), onion(342, 34, 12, 10), vlines([254, 346], 34, G), finial(300, 12, 4),
       box(420, 40, 520, G), dome(470, 40, 30, 18), onion(430, 40, 12, 10), onion(510, 40, 12, 10), windows(426, 50, 8, 3, 12, 11, 4, 6)),
     P(water(60, 240, G), boat(90, G - 2, 30), boat(150, G - 2, 24), boat(200, G - 2, 18, sail=False)),
     back_skyline('modern', 360, 560, 441, 64, 76, skip=[(415, 525)]))

# ------------------------------------------------------------------ Japan & East Asia
def torii(cx, base, w=60, h=46):
    return P(line(cx - w * 0.33, base, cx - w * 0.3, base - h + 8), line(cx + w * 0.33, base, cx + w * 0.3, base - h + 8),
             f'M{f(cx - w / 2 - 4)} {f(base - h + 2)} Q{f(cx)} {f(base - h + 6)} {f(cx + w / 2 + 4)} {f(base - h + 2)} L{f(cx + w / 2 + 2)} {f(base - h + 6)} Q{f(cx)} {f(base - h + 9)} {f(cx - w / 2 - 2)} {f(base - h + 6)} Z',
             hline(cx - w * 0.38, cx + w * 0.38, base - h + 15), line(cx, base - h + 8, cx, base - h + 15))


city('tokyo',
     P(poly([(120, G), (200, 30), (216, 28), (232, 30), (320, G)]), mountain([(200, 30), (216, 28), (232, 30)], snow=[(210, 32), (224, 32)]),
       f'M412 {G} Q420 60 422 26 M438 {G} Q430 60 428 26', box(419, 26, 431, 30), box(416, 30, 434, 34), hline(418, 432, 48), hline(419, 431, 58), box(421, 10, 429, 16), box(419, 16, 431, 19), line(422, 19, 422, 26), line(428, 19, 428, 26), line(425, 10, 425, -4),
       ' '.join(line(412 + i * 1.5, G - i * 9, 438 - i * 1.5, G - (i + 1) * 9) for i in range(5))),
     P(torii(320, G, 40, 30), skyscraper(470, 16, 30), skyscraper(490, 14, 44, crown='spire'), skyscraper(508, 18, 36), skyscraper(352, 14, 48), skyscraper(370, 16, 56, crown='stepped')),
     back_skyline('modern', 330, 560, 451, 64, 76, skip=[(395, 455), (345, 390)]))


def japanese_castle(cx, base=G):
    out = [poly([(cx - 46, base), (cx - 38, base - 18), (cx + 38, base - 18), (cx + 46, base)]), box(cx - 30, base - 28, cx + 30, base - 18)]
    y, w = base - 28, 74
    for i in range(4):
        out.append(pagoda_roof(cx, y, w, 6, 3))
        w *= 0.78
        if i < 3:
            out.append(box(cx - w * 0.38, y - 16, cx + w * 0.38, y - 6))
            out.append(windows(cx - w * 0.3, y - 13, 3, 1, w * 0.24, 0, 2.5, 3))
            y -= 16
    out.append(P(line(cx - 7, y - 6, cx - 9, y - 10), line(cx + 7, y - 6, cx + 9, y - 10)))
    return P(*out)


city('osaka',
     japanese_castle(300),
     P(' '.join(tree(x, 20, r=6) for x in [180, 200, 220, 380, 400, 420]), skyscraper(470, 16, 32), skyscraper(490, 18, 22, crown='flat'), f'M100 {G} Q108 50 116 {G}', circle(108, 44, 6)),
     back_skyline('modern', 40, 560, 461, 64, 76, skip=[(160, 440), (90, 125)]))

city('kyoto',
     P(pagoda(300, G, 5, 44, 16), torii(160, G, 64, 50)),
     P(torii(200, G, 44, 36), torii(232, G, 34, 28), ' '.join(P(line(x, G, x, 34 + (x % 7)), hlines(x - 1, x + 1, [70, 56, 44]), f'M{x} {40 + x % 7} q6 -2 9 2 M{x} {50} q-6 -2 -9 2') for x in [420, 434, 450, 466, 482])),
     back_skyline('asia', 40, 560, 471, 66, 78, skip=[(120, 260), (260, 340), (410, 495)]))

city('seul',
     P(box(220, 56, 380, G), arcade(226, 374, G, 14, 7), pagoda_roof(300, 56, 176, 10, 5), box(250, 38, 350, 52), pagoda_roof(300, 38, 120, 10, 5),
       f'M430 {G} Q470 50 510 {G}', line(468, 68, 468, 26), line(472, 68, 472, 26), box(463, 20, 477, 28), hline(464, 476, 32), line(470, 20, 470, 2)),
     P(f'M60 {G} Q110 52 170 {G}', skyscraper(130, 14, 40, win=False)),
     back_skyline('modern', 40, 560, 481, 68, 80, skip=[(215, 385), (425, 515), (60, 170)]))


def temple_heaven(cx, base=G):
    return P(stairs(cx - 50, cx + 50, base, 3, 3, 8), box(cx - 26, base - 22, cx + 26, base - 9), pagoda_roof(cx, base - 22, 64, 8, 3), box(cx - 20, base - 36, cx + 20, base - 30),
             pagoda_roof(cx, base - 36, 52, 8, 3), box(cx - 14, base - 50, cx + 14, base - 44), f'M{cx - 22} {base - 50} Q{cx} {base - 66} {cx + 22} {base - 50}', finial(cx, base - 62, 5))


city('pekin',
     temple_heaven(300),
     P(f'M60 70 L100 54 L140 62 L180 46 L220 58', f'M60 74 L100 58 L140 66 L180 50 L220 62', box(96, 46, 106, 56), box(176, 38, 186, 48), poly([(94, 46), (101, 42), (108, 46)]), poly([(174, 38), (181, 34), (188, 38)]),
       box(400, 60, 520, G), pagoda_roof(460, 60, 130, 10, 4), door(450, 20, G, 18)),
     back_skyline('asia', 40, 560, 491, 66, 78, skip=[(240, 360), (395, 525), (60, 225)]))

city('hongkong',
     P(skyscraper(240, 18, 26, crown='spire'), f'M280 {G} V30 L290 18 L300 30 V{G}', poly([(280, 46), (300, 34)]), poly([(280, 62), (300, 50)]), line(290, 18, 290, 2),
       skyscraper(306, 18, 36), skyscraper(330, 20, 20, crown='stepped'), skyscraper(358, 16, 40), skyscraper(380, 22, 30)),
     P(water(60, 560, G), P(f'M100 {G - 2} L140 {G - 2} L136 {G + 2} H104 Z', line(118, G - 2, 118, G - 30), f'M118 {G - 30} Q130 {G - 22} 134 {G - 8} H118', f'M118 {G - 26} Q108 {G - 18} 106 {G - 8} H118'),
       mountain([(420, 60), (470, 30), (510, 44), (560, 62)])),
     back_skyline('modern', 200, 420, 501, 60, 74, skip=[(235, 405)]))

city('bangkok',
     P(f'M270 {G} L280 56 H320 L330 {G}', f'M280 56 Q288 44 292 30 Q296 14 300 2 Q304 14 308 30 Q312 44 320 56', hlines(285, 315, [50, 44]), hlines(290, 310, [36, 30]), circle(300, 22, 3),
       *[P(f'M{x - 18} {G} L{x - 12} 64 H{x + 12} L{x + 18} {G}', f'M{x - 12} 64 Q{x - 6} 54 {x} 40 Q{x + 6} 54 {x + 12} 64') for x in (200, 400)]),
     P(water(440, 560, G), boat(470, G - 2, 34, sail=False), box(90, 58, 160, G), pagoda_roof(125, 58, 80, 12, 5), pagoda_roof(125, 50, 60, 10, 4)),
     back_skyline('asia', 40, 560, 511, 66, 78, skip=[(85, 165), (175, 425)]))

city('singapur',
     P(*[box(x, 30, x + 22, G) for x in (210, 270, 330)], f'M200 30 L360 26 Q376 24 372 32 L200 32 Z', vlines([216, 276, 336], 36, G - 4),
       f'M420 {G} V70 Q440 50 460 70 V{G}', f'M424 70 Q440 58 456 70', f'M462 {G} V72 Q478 54 494 72 V{G}'),
     P(water(60, 560, G), *[P(line(x, G, x, 50), f'M{x - 10} 50 Q{x} 40 {x + 10} 50', f'M{x - 7} 50 L{x} 56 L{x + 7} 50') for x in (110, 140, 160)], ferris(530, 48, 22, 12)),
     back_skyline('modern', 40, 560, 521, 62, 76, skip=[(100, 170), (195, 380), (425, 495), (505, 555)]))

city('bali',
     P(f'M240 {G} L246 44 L256 34 L262 16 L270 34 L276 {G} M324 {G} L330 34 L338 16 L344 34 L354 44 L360 {G}', hlines(250, 270, [50, 62]), hlines(330, 350, [50, 62]),
       *[pagoda_roof(450, y, w, 6, 2) for y, w in [(70, 60), (58, 48), (46, 36), (34, 26)]], line(450, G, 450, 70), box(434, 70, 466, G)),
     P(*[P(f'M{x1} {y} Q{(x1 + x2) / 2} {y - 6} {x2} {y}') for x1, x2, y in [(60, 200, 66), (60, 200, 74), (60, 200, 82), (380, 540, 80)]], palm(180, 40), palm(520, 34)),
     '')

city('hanoi',
     P(box(250, 56, 350, G), pagoda_roof(300, 56, 116, 8, 4), box(266, 38, 334, 50), pagoda_roof(300, 38, 84, 8, 4), box(282, 22, 318, 32), pagoda_roof(300, 22, 52, 8, 4), arcade(256, 344, G, 14, 4)),
     P(water(60, 220, G), f'M100 {G} Q140 74 180 {G}', box(130, 56, 150, 74), pagoda_roof(140, 56, 30, 6, 3), *[P(line(x, G, x, 60), f'M{x - 12} 60 Q{x} 50 {x + 12} 60') for x in (400, 430)], line(480, G, 486, 54), poly([(470, 54), (486, 46), (502, 54)])),
     back_skyline('asia', 360, 560, 531, 64, 78, skip=[(395, 440), (465, 505)]))

# ------------------------------------------------------------------ Middle East & Caucasus
city('dubai',
     P(f'M300 {G} V58 L294 54 V30 L297 28 V10 L300 0 L303 10 V28 L306 30 V54 L310 58 V{G}', hlines(294, 306, [40, 46]), line(300, -4, 300, 0),
       f'M430 {G} Q430 30 456 18 Q446 46 470 {G}', line(456, 18, 456, G), hline(436, 466, 60),
       f'M180 {G} V40 Q200 30 220 40 V{G}', circle(200, 52, 10)),
     P(skyscraper(240, 16, 44), skyscraper(260, 18, 34, crown='slant'), skyscraper(340, 16, 40, crown='spire'), skyscraper(360, 20, 52), skyscraper(384, 14, 46), water(480, 560, G), palm(510, 26)),
     back_skyline('modern', 40, 560, 541, 66, 78, skip=[(175, 400), (425, 475)]))

city('tiflis',
     P(f'M200 74 Q260 60 320 70 Q360 76 400 66', f'M200 78 Q260 64 320 74 Q360 80 400 70', vlines([220, 260, 300, 340, 380], 66, 78),
       box(470, 34, 490, 50), poly([(466, 34), (480, 24), (494, 34)]), line(480, 24, 480, 16), poly([(440, G), (460, 50), (500, 44), (540, G)]),
       box(120, 50, 160, G), box(130, 34, 150, 50), spire(140, 34, 20, 18), cross(140, 16, 4)),
     P(water(60, 560, G), *[P(box(x, G - 22, x + 16, G), rect(x + 2, G - 18, 12, 4)) for x in (200, 220, 240, 340, 360)]),
     back_skyline('hills', 40, 560, 551, 50, 66))

city('baku',
     P(*[P(f'M{x} {G} V{56 - d} Q{x} {28 - d} {x + 22} {12 - d} Q{x + 32} {34 - d} {x + 32} {56 - d} V{G}', vlines([x + 16], 30 - d, G - 6), hlines(x + 4, x + 28, [64 - d, 78 - d])) for x, d in [(240, 0), (284, 8), (328, 0)]]),
     P(water(60, 220, G), water(400, 560, G), box(120, 46, 150, G), poly([(120, 46), (135, 36), (150, 46)]), box(160, 56, 190, G), dome(175, 56, 20, 8), box(420, 52, 470, G), pointed_door(436, 18, G, 26)),
     back_skyline('modern', 40, 560, 561, 64, 76, skip=[(110, 200), (235, 365), (415, 475)]))

# ------------------------------------------------------------------ Americas
def statue_liberty(cx, base=G):
    return P(poly([(cx - 12, base), (cx - 10, base - 20), (cx + 10, base - 20), (cx + 12, base)]), box(cx - 7, base - 30, cx + 7, base - 20),
             f'M{cx - 5} {base - 30} L{cx - 4} {base - 52} Q{cx} {base - 56} {cx + 4} {base - 52} L{cx + 5} {base - 30}', circle(cx, base - 58, 3),
             ' '.join(line(cx, base - 60, cx + 5 * math.cos(math.radians(a)), base - 60 + 5 * math.sin(math.radians(a))) for a in (-150, -120, -90, -60, -30)),
             line(cx + 4, base - 50, cx + 9, base - 70), rect(cx + 7, base - 74, 4, 4), f'M{cx + 9} {base - 74} Q{cx + 7} {base - 78} {cx + 9} {base - 80} Q{cx + 11} {base - 78} {cx + 9} {base - 74}')


def empire_state(cx, base=G):
    return P(box(cx - 18, base - 46, cx + 18, base), box(cx - 12, base - 60, cx + 12, base - 46), box(cx - 7, base - 72, cx + 7, base - 60), box(cx - 4, base - 78, cx + 4, base - 72), line(cx, base - 78, cx, base - 90),
             vlines(frange(cx - 14, cx + 14, 4), base - 44, base - 4), vlines(frange(cx - 9, cx + 9, 3), base - 58, base - 48))


def chrysler(cx, base=G):
    return P(box(cx - 9, base - 56, cx + 9, base), f'M{cx - 9} {base - 56} Q{cx - 8} {base - 66} {cx} {base - 74} Q{cx + 8} {base - 66} {cx + 9} {base - 56}',
             f'M{cx - 6} {base - 58} Q{cx} {base - 66} {cx + 6} {base - 58} M{cx - 4} {base - 63} Q{cx} {base - 69} {cx + 4} {base - 63}', line(cx, base - 74, cx, base - 84), vlines([cx - 4, cx, cx + 4], base - 52, base - 4))


city('newyork',
     P(empire_state(290), chrysler(336), statue_liberty(130)),
     P(water(60, 200, G), skyscraper(220, 18, 40), skyscraper(244, 22, 30, crown='stepped'), skyscraper(358, 18, 40), skyscraper(380, 16, 24, crown='spire'), skyscraper(400, 20, 46),
       suspension(420, 560, 74, 24, 44, 0.75, 8)),
     back_skyline('modern', 200, 420, 571, 60, 74, skip=[(265, 350)]))

city('sanfrancisco',
     P(suspension(100, 500, 66, 80, 8, 0.92, 18), line(180, 66, 180, G), line(420, 66, 420, G)),
     P(water(60, 560, G), mountain([(60, 70), (110, 52), (150, 70)]), poly([(520, G), (530, 46), (540, G)]), mountain([(470, 74), (520, 60), (560, 72)])),
     '')

city('toronto',
     P(f'M290 {G} L296 34 M312 {G} L306 34', line(301, G, 301, 36), f'M290 32 Q301 22 312 32 L308 38 H294 Z', hline(292, 310, 32), box(297, 12, 305, 22), hline(296, 306, 14), line(301, 12, 301, -4), f'M240 {G} Q300 72 360 {G}'),
     P(water(60, 560, G), skyscraper(340, 16, 46), skyscraper(360, 18, 52, crown='flat'), skyscraper(382, 14, 40), skyscraper(244, 18, 50), skyscraper(222, 14, 58), skyscraper(200, 18, 46), boat(450, G - 2, 30)),
     back_skyline('modern', 40, 560, 581, 66, 78, skip=[(190, 405)]))

city('meksikosehri',
     P(stairs(170, 430, G, 1, 0, 0), poly([(170, G), (200, 70), (400, 70), (430, G)]), poly([(204, 70), (230, 54), (370, 54), (396, 70)]), poly([(234, 54), (256, 40), (344, 40), (366, 54)]),
       poly([(260, 40), (278, 28), (322, 28), (340, 40)]), box(284, 18, 316, 28), line(292, G, 296, 28), line(308, G, 304, 28), hlines(286, 314, [22])),
     P(f'M480 {G} V40', box(472, 30, 488, 40), poly([(468, 30), (480, 18), (492, 30)]), line(480, 18, 480, 10), circle(480, 8, 2), ' '.join(line(x, G, x, G - 6) for x in frange(120, 160, 8)), mountain([(60, G), (110, 50), (150, G)], snow=[(110, 50)])),
     back_skyline('modern', 40, 560, 591, 64, 78, skip=[(165, 435), (465, 495), (60, 160)]))


def cristo(cx, base, h=40):
    t = base - h
    return P(line(cx - 2, base, cx - 2, t + 12), line(cx + 2, base, cx + 2, t + 12), poly([(cx - 2, base), (cx - 4, base - 2), (cx + 4, base - 2), (cx + 2, base)]),
             f'M{cx - 20} {t + 10} H{cx + 20} L{cx + 18} {t + 13} H{cx + 3} M{cx - 3} {t + 13} H{cx - 18} Z', circle(cx, t + 6, 2.6), f'M{cx - 3} {t + 13} L{cx - 4} {t + 28} M{cx + 3} {t + 13} L{cx + 4} {t + 28}')


city('rio',
     P(f'M180 {G} Q230 46 280 40 Q330 38 380 70 Q400 {G} 420 {G}', cristo(280, 40, 38)),
     P(f'M430 {G} Q440 40 470 26 Q490 22 500 40 Q512 62 530 {G}', line(400, 74, 470, 30), circle(436, 52, 2), water(60, 180, G), palm(100, 30), palm(130, 24), f'M60 {G} Q120 82 180 {G}'),
     back_skyline('modern', 60, 180, 601, 72, 80))

city('buenosaires',
     P(f'M292 {G} V20 L300 2 L308 20 V{G}', hline(290, 310, 20), rect(296, 44, 8, 8),
       f'M400 {G} L410 50 L420 46 L428 50 L436 {G}', box(410, 60, 430, G)),
     P(box(130, 50, 230, G), box(160, 38, 200, 50), dome(180, 38, 26, 14), finial(180, 24, 4), colonnade(140, 220, G, 58, 8, 1), *[P(box(x, G - h, x + 30, G), windows(x + 5, G - h + 5, 3, 2, 8, 8, 4, 4)) for x, h in [(340, 30), (460, 36), (500, 26)]],
       f'M440 {G} Q460 74 480 {G}'),
     back_skyline('modern', 40, 560, 611, 62, 76, skip=[(125, 235), (285, 315), (395, 440)]))

city('cusco',
     P(poly([(160, G), (210, 70), (260, 30), (300, 18), (336, 34), (380, 64), (430, G)]), *[hline(220 + i * 6, 420 - i * 10, 78 - i * 8) for i in range(5)],
       *[rect(250 + i * 14, 48, 10, 8) for i in range(6)], f'M300 18 Q312 6 326 12 Q336 18 336 34'),
     P(mountain([(60, G), (110, 40), (150, 56), (190, G)], snow=[(110, 40)]), mountain([(440, G), (490, 46), (540, G)], snow=[(490, 46)]), ' '.join(line(x, G, x, G - 4) for x in frange(200, 400, 10))),
     '')

# ------------------------------------------------------------------ Africa & Oceania
city('kapstadt',
     P(poly([(140, G), (190, 42), (200, 36), (400, 36), (410, 42), (460, G)]), line(200, 36, 210, 50), line(400, 36, 390, 50), line(300, 36, 300, 42)),
     P(water(60, 560, G), boat(470, G - 2, 30), box(110, 60, 124, G), spire(117, 60, 14, 8), line(110, 72, 124, 72), mountain([(480, G), (510, 56), (540, 70)]), skyscraper(200, 14, 56, win=False), skyscraper(220, 16, 62, win=False)),
     '')

city('zanzibar',
     P(f'M230 80 Q300 92 370 80 L364 72 H236 Z', line(300, 72, 300, 16), f'M300 18 Q348 36 336 70 H300 Z', line(300, 30, 336, 70)),
     P(water(60, 560, G), palm(140, 44), palm(166, 36, lean=-6), palm(460, 40), f'M60 {G} Q110 76 180 {G}', box(480, 56, 520, G), door(492, 16, G, 22)),
     '')


def opera_sydney(cx, base=G):
    out = [box(cx - 70, base - 8, cx + 70, base)]
    for dx, h, w, lean in [(-46, 40, 36, -1), (-14, 52, 42, -1), (20, 44, 36, -1), (48, 30, 28, -1)]:
        x = cx + dx
        out.append(f'M{f(x - w / 2)} {f(base - 8)} Q{f(x - w * 0.35)} {f(base - 8 - h * 0.6)} {f(x + w * 0.35)} {f(base - 8 - h)} Q{f(x + w * 0.15)} {f(base - 8 - h * 0.4)} {f(x + w / 2)} {f(base - 8)}')
        out.append(f'M{f(x - w * 0.1)} {f(base - 8)} Q{f(x)} {f(base - 8 - h * 0.45)} {f(x + w * 0.35)} {f(base - 8 - h)}')
    return P(*out)


city('sidney',
     opera_sydney(240),
     P(water(60, 560, G), f'M360 {G} Q440 14 520 {G}', f'M372 {G} Q440 30 508 {G}', hline(340, 540, 70), hline(340, 540, 73),
       ' '.join(line(x, 70, x, 88 - 116 * ((x - 372) / 136) * (1 - (x - 372) / 136)) for x in frange(386, 494, 12)),
       box(342, 56, 358, 73), box(522, 56, 538, 73), boat(100, G - 2, 28)),
     back_skyline('modern', 300, 560, 621, 56, 70, skip=[(330, 545)]))

city('queenstown',
     P(mountain([(60, G), (130, 30), (180, 50), (240, 18), (300, 46), (360, 24), (430, 52), (480, 34), (540, G)], snow=[(130, 30), (240, 18), (360, 24), (480, 34)])),
     P(water(60, 560, G), f'M140 80 Q300 70 460 80', boat(260, G - 2, 30, sail=False), line(276, G - 6, 276, G - 14), hline(272, 280, G - 14), line(400, 74, 460, 46), circle(446, 52, 2)),
     '')

# ------------------------------------------------------------------ build
if __name__ == '__main__':
    ids = json.loads(subprocess.check_output(['node', '-e', 'const vm=require("vm"),fs=require("fs");const c={};vm.runInNewContext(fs.readFileSync("www/js/cities.js","utf8")+";this.C=CITIES",c);process.stdout.write(JSON.stringify(Object.keys(c.C)))']))
    missing = [i for i in ids if i not in A]
    if missing:
        sys.exit('missing drawings: ' + ', '.join(missing))
    out = '/* City line drawings: viewBox 0 -16 600 106, ground at y=88. Generated by tools/city_art.py; do not edit by hand. */\nconst CITY_ART = {\n'
    out += ',\n'.join(f'  {k}: {json.dumps(A[k], ensure_ascii=False)}' for k in ids) + '\n};\n'
    open(sys.argv[1], 'w').write(out)
    print(len(ids), 'drawings')
