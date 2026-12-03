"""Builds www/js/city-art.js: one line drawing per city in a 600x90 frame.

The 36 original drawings are kept as they were; new cities are drawn here with the same
conventions: a main stroke, a lighter detail stroke and a ground line at y=88.
Strokes use var(--gold) so every drawing takes the current theme's accent."""
import json, math, re, subprocess, sys

def svg(main, detail='', ground=True):
    g = '<path d="M60 88 L540 88" />' if ground else ''
    return ('<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg">'
            f'<g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{main}" /></g>'
            f'<g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none" stroke-linecap="round" stroke-linejoin="round">{f"<path d={chr(34)}{detail}{chr(34)} />" if detail else ""}{g}</g></svg>')

def f(n): return f'{n:.1f}'.rstrip('0').rstrip('.')
def circle(cx, cy, r):
    return f'M{f(cx-r)} {f(cy)} A{f(r)} {f(r)} 0 1 0 {f(cx+r)} {f(cy)} A{f(r)} {f(r)} 0 1 0 {f(cx-r)} {f(cy)}'
def arch(x1, x2, base, top):
    return f'M{f(x1)} {f(base)} Q{f((x1+x2)/2)} {f(top)} {f(x2)} {f(base)}'
def rect(x, y, w, h): return f'M{f(x)} {f(y)} h{f(w)} v{f(h)} h{f(-w)} Z'
def windows(x, y, cols, rows, dx, dy, w=4, h=5):
    return ' '.join(rect(x+i*dx, y+j*dy, w, h) for i in range(cols) for j in range(rows))
def vlines(xs, y1, y2): return ' '.join(f'M{f(x)} {f(y1)} L{f(x)} {f(y2)}' for x in xs)

A = {}
# --- Europe ---
A['lizbon'] = svg(
    'M250 88 V45 H290 V88 M246 45 H294 M250 45 V38 M258 45 V38 M266 45 V38 M274 45 V38 M282 45 V38 M290 45 V38 M262 38 V24 H278 V38 M260 24 H280 M266 24 Q270 14 274 24',
    'M262 60 Q270 50 278 60 V72 H262 Z M330 88 V30 M450 88 V30 M330 30 Q390 62 450 30 M300 62 L330 30 M450 30 L540 62 M300 70 H540 ' + vlines(range(345, 440, 15), 46, 70))
A['porto'] = svg(
    arch(180, 420, 88, 30) + ' M160 40 H440 M200 40 V88 M400 40 V88',
    vlines(range(220, 390, 20), 40, 52) + ' M190 88 L195 75 M410 88 L405 75 ' + ' '.join(rect(450 + i*18, 60 - (i % 2) * 8, 14, 28 + (i % 2) * 8) for i in range(4)) + ' ' + ' '.join(rect(70 + i*18, 64 - (i % 2) * 6, 14, 24 + (i % 2) * 6) for i in range(5)))
A['prag'] = svg(
    'M60 88 ' + ' '.join(arch(80 + i*60, 140 + i*60, 88, 62) for i in range(4)) + ' M60 62 H330 M400 88 V40 L412 14 L424 40 V88 M460 88 V40 L472 14 L484 40 V88 M424 52 H460 M424 88 V52 M460 88 V52',
    'M406 30 L412 22 L418 30 M466 30 L472 22 L478 30 M436 64 Q442 56 448 64 V76 H436 Z ' + vlines([200, 260], 50, 62))
A['viyana'] = svg(
    circle(170, 48, 36) + ' M150 88 L170 48 L190 88 M320 88 V44 L345 4 L370 44 V88',
    ' '.join(f'M170 48 L{f(170+36*math.cos(a*math.pi/6))} {f(48+36*math.sin(a*math.pi/6))}' for a in range(12)) + ' ' + ' '.join(rect(170+36*math.cos(a*math.pi/6)-3, 48+36*math.sin(a*math.pi/6)-2, 6, 5) for a in range(12)) + ' M330 60 H360 M335 44 L345 22 L355 44 M380 88 V56 L400 46 L420 56 V88 M380 64 H420')
A['budapeste'] = svg(
    'M120 88 V58 H480 V88 M260 58 Q300 10 340 58 M300 22 V8 M140 58 V40 L146 30 L152 40 V58 M448 58 V40 L454 30 L460 40 V58 M200 58 V46 L206 38 L212 46 V58 M388 58 V46 L394 38 L400 46 V58',
    vlines(range(130, 480, 12), 64, 80) + ' M60 88 Q90 84 120 88 M480 88 Q510 84 540 88 M270 46 H330')
A['kopenhag'] = svg(
    ' '.join(f'M{x} 88 V{y} L{x+16} {y-14} L{x+32} {y} V88' for x, y in [(120, 50), (152, 44), (184, 52), (216, 46), (248, 50), (280, 42), (312, 48), (344, 52), (376, 46)]),
    ' '.join(windows(x+6, y+6, 2, 3, 12, 10) for x, y in [(120, 50), (152, 44), (184, 52), (216, 46), (248, 50), (280, 42), (312, 48), (344, 52), (376, 46)]) + ' M430 80 L470 80 L462 86 H438 Z M450 80 V50 M450 52 L470 76 H450')
A['stockholm'] = svg(
    'M220 88 V50 H380 V88 M330 50 V18 H352 V50 M326 18 H356 M332 18 L336 8 L341 18 L346 8 L350 18',
    vlines(range(232, 330, 12), 60, 76) + ' M60 88 Q130 82 220 88 M380 88 Q460 82 540 88 ' + windows(335, 24, 2, 2, 10, 10))
A['oslo'] = svg(
    'M150 88 L260 40 L380 52 L470 88 M260 40 L280 88 M380 52 L360 88 M300 46 V30 H330 V49',
    'M170 80 L260 50 M190 86 L265 58 M380 60 L440 82 M60 88 Q100 85 150 88 M470 88 Q510 85 540 88 ' + vlines(range(285, 356, 10), 60, 88))
A['reykjavik'] = svg(
    'M300 4 L292 30 V88 M300 4 L308 30 V88 M292 30 H308 ' + ' '.join(f'M{300-12-i*12} 88 V{36+i*10} H{300-i*12} M{300+12+i*12} 88 V{36+i*10} H{300+i*12}' for i in range(4)),
    'M296 40 H304 V50 H296 Z M120 88 L180 60 L230 88 M380 88 L440 56 L520 88 M440 56 L450 62 L460 58')
A['dublin'] = svg(
    arch(150, 330, 88, 54) + ' M140 70 H340 M420 88 L424 6 L428 88',
    vlines(range(165, 320, 12), 60, 70) + ' M60 88 Q100 84 150 88 M330 88 Q380 84 420 88 M150 72 Q240 54 330 72')
A['bruksel'] = svg(
    ' '.join(circle(x, y, 9) for x, y in [(300, 14), (264, 32), (336, 32), (300, 46), (264, 62), (336, 62), (300, 78)]) + ' M300 87 V88',
    'M300 23 V37 M300 55 V69 M272 38 L292 42 M328 38 L308 42 M272 56 L292 50 M328 56 L308 50 M264 41 V53 M336 41 V53 M268 70 L292 76 M332 70 L308 76 M285 88 L300 87 L315 88')
A['zurih'] = svg(
    'M250 88 V40 H274 V88 M326 88 V40 H350 V88 M248 40 Q262 20 276 40 M324 40 Q338 20 352 40 M274 60 H326 M274 88 V60 M326 88 V60',
    'M60 70 L120 30 L170 60 L220 26 L250 44 M350 44 L400 22 L450 56 L500 32 L540 60 M256 50 H268 M332 50 H344 ' + arch(290, 310, 88, 70))
A['varsova'] = svg(
    'M260 88 V60 H340 V88 M272 60 V40 H328 V60 M284 40 V22 H316 V40 M292 22 V12 H308 V22 M300 12 V2',
    vlines(range(270, 335, 10), 66, 84) + ' ' + vlines(range(280, 325, 8), 44, 56) + ' M200 88 V70 H260 M340 70 H400 V88')
A['krakow'] = svg(
    'M260 88 V30 L268 12 L276 30 V88 M310 88 V38 L318 22 L326 38 V88 M276 54 H310 M276 88 V54 M310 88 V54 M272 88 V88',
    'M262 18 H274 M264 30 H272 M314 30 H322 M282 70 Q293 60 304 70 V88 M120 88 V60 H220 V88 M120 60 L170 46 L220 60 M380 88 V64 H500 V88')
A['dubrovnik'] = svg(
    'M100 88 V58 H460 V88 M380 58 V30 H420 V58 M374 30 H426 M380 30 V24 M390 30 V24 M400 30 V24 M410 30 V24 M420 30 V24',
    'M60 88 Q80 84 100 88 M460 88 Q500 84 540 88 ' + ' '.join(f'M{x} 58 V52' for x in range(110, 460, 10)) + ' ' + ' '.join(rect(130 + i*36, 40, 22, 18) for i in range(6)) + ' ' + ' '.join(f'M{128+i*36} 40 L{141+i*36} 32 L{154+i*36} 40' for i in range(6)))
A['floransa'] = svg(
    'M230 88 V58 H370 V88 M250 58 Q300 0 350 58 M300 16 V6 M292 16 H308 M410 88 V20 H430 V88 M406 20 H434',
    'M270 34 Q300 26 330 34 M262 46 Q300 36 338 46 M300 16 V58 ' + windows(414, 28, 2, 5, 8, 11, 4, 6) + ' M150 88 V70 H230')
A['venedik'] = svg(
    arch(220, 380, 88, 40) + ' M200 70 H400 M120 82 Q160 92 250 84 L262 74',
    vlines(range(240, 370, 20), 52, 70) + ' ' + ' '.join(arch(240+i*30, 260+i*30, 70, 60) for i in range(5)) + ' M140 82 L136 64 M450 88 V40 L456 30 L462 40 V88')
# --- Türkiye ---
A['izmir'] = svg(
    'M285 88 V58 H315 V88 M289 58 V36 H311 V58 M293 36 V24 H307 V36 M300 24 V14',
    circle(300, 46, 6) + ' M300 42 V46 L303 48 M150 88 V50 M150 50 Q130 40 120 46 M150 50 Q170 38 182 44 M150 50 Q140 34 130 32 M150 50 Q162 34 172 32 M440 88 V54 M440 54 Q420 46 410 52 M440 54 Q460 44 470 50')
A['ankara'] = svg(
    'M160 88 V60 H440 V88 M150 60 H450 M160 60 V50 H440 V60',
    vlines(range(176, 430, 16), 60, 88) + ' M220 50 L300 38 L380 50')
A['mardin'] = svg(
    ' '.join(rect(100 + i*44, 70 - i*8 if i < 5 else 70 - (9-i)*8, 40, 18 + (i*8 if i < 5 else (9-i)*8)) for i in range(10)) + ' M330 30 V10 M326 14 H334',
    ' '.join(arch(108 + i*44, 128 + i*44, 80 - (i*8 if i < 5 else (9-i)*8) + 4, 72 - (i*8 if i < 5 else (9-i)*8)) for i in range(10)) + ' M320 30 Q330 22 340 30')
A['trabzon'] = svg(
    'M200 88 L240 30 L300 50 L360 20 L420 60 L460 88 M300 58 H360 V70 H300 Z',
    'M310 58 V70 M320 58 V70 M330 58 V70 M340 58 V70 M350 58 V70 M300 58 L330 52 L360 58 M120 88 L160 64 L200 88 M460 88 L500 70 L540 88')
# --- Americas ---
A['newyork'] = svg(
    'M120 88 V44 L124 38 L130 30 V22 H134 V30 L140 38 L144 44 V88 M300 88 V30 H316 V20 H324 V10 H328 V2 H332 V10 H336 V20 H344 V30 H360 V88',
    'M126 30 L132 18 L138 30 M120 44 H144 M180 88 V50 H220 V88 M220 88 V40 H250 V88 M250 88 V58 H290 V88 M360 88 V46 H400 V88 M400 88 V60 H440 V88 M440 88 V36 H470 V88 ' + windows(306, 38, 4, 4, 12, 12))
A['sanfrancisco'] = svg(
    'M200 88 V20 M216 88 V20 M384 88 V20 M400 88 V20 M196 20 H220 M380 20 H404 M196 40 H220 M380 40 H404 M60 66 H540',
    'M60 60 Q130 66 200 22 M216 22 Q300 64 384 22 M400 22 Q470 66 540 60 ' + vlines(range(232, 380, 14), 44, 66) + ' ' + vlines([80, 100, 120, 140, 160, 180], 60, 66))
A['toronto'] = svg(
    'M296 88 V40 L300 4 L304 40 V88 M290 40 Q300 28 310 40 Q300 48 290 40',
    'M298 60 H302 M200 88 V54 H240 V88 M240 88 V44 H270 V88 M330 88 V50 H360 V88 M360 88 V60 H400 V88 M400 88 V40 H430 V88 M130 88 V64 H200')
A['meksikosehri'] = svg(
    'M170 88 L200 70 H400 L430 88 M210 70 L230 54 H370 L390 70 M240 54 L256 40 H344 L360 54 M266 40 L280 28 H320 L334 40',
    'M290 88 L296 28 M310 88 L304 28 M280 28 V20 H320 V28')
A['rio'] = svg(
    'M180 88 Q240 40 300 36 Q360 40 420 88 M300 36 V8 M284 16 H316',
    'M296 8 Q300 4 304 8 M440 88 Q470 30 500 40 Q520 50 540 88 M60 88 Q100 70 140 88')
A['buenosaires'] = svg(
    'M290 88 V18 L300 4 L310 18 V88',
    'M296 40 H304 V48 H296 Z M150 88 V60 H210 V88 M210 88 V50 H250 V88 M350 88 V54 H390 V88 M390 88 V62 H450 V88 M180 60 Q180 48 192 48 Q204 48 204 60')
A['cusco'] = svg(
    'M200 88 L260 70 L300 18 L330 30 L360 58 L420 88',
    'M220 82 H400 M236 76 H390 M252 70 H376 M150 88 L200 74 M420 88 L480 72 L540 88 ' + ' '.join(rect(260 + i*14, 60, 10, 8) for i in range(6)))
# --- Asia ---
A['seul'] = svg(
    'M260 88 Q300 60 340 88 M300 72 V14 M292 30 H308 V40 H292 Z M300 14 V4',
    'M60 88 Q120 70 180 88 M150 70 Q180 58 210 70 M152 70 V88 M208 70 V88 M400 70 Q440 58 480 70 M402 70 V88 M478 70 V88')
A['pekin'] = svg(
    'M230 88 V74 H370 V88 M220 74 Q300 60 380 74 M246 62 Q300 48 354 62 M260 50 Q300 34 340 50 M300 36 V24',
    vlines(range(244, 360, 12), 74, 88) + ' M252 62 V74 M348 62 V74 M266 50 V62 M334 50 V62 M296 24 H304')
A['hongkong'] = svg(
    'M200 88 V30 L214 20 V88 M240 88 V44 H262 V88 M280 88 V16 L290 6 L300 16 V88 M320 88 V40 H344 V88 M360 88 V24 H380 V88',
    'M120 82 Q150 92 180 82 L176 76 H124 Z M140 76 V44 L162 56 L140 62 M150 76 V48 ' + windows(286, 24, 2, 5, 8, 11) + ' M60 88 Q90 85 120 88')
A['bangkok'] = svg(
    'M270 88 L282 50 L290 50 L296 20 L300 4 L304 20 L310 50 L318 50 L330 88',
    'M282 50 H318 M288 64 H312 M292 36 H308 M200 88 L210 62 L220 62 L226 46 L232 62 L242 62 L252 88 M348 88 L358 62 L368 62 L374 46 L380 62 L390 62 L400 88')
A['singapur'] = svg(
    'M230 88 V28 H252 V88 M290 88 V28 H312 V88 M350 88 V28 H372 V88 M220 28 H382 Q390 24 392 30 H220',
    'M100 88 V60 M88 54 Q100 46 112 54 M140 88 V56 M128 50 Q140 42 152 50 M460 88 V56 M448 50 Q460 42 472 50 M500 88 V62 M488 56 Q500 48 512 56')
A['bali'] = svg(
    'M240 88 L246 40 L258 30 L262 14 L270 30 L276 88 M324 88 L330 30 L338 14 L342 30 L354 40 L360 88',
    'M276 88 V70 M324 88 V70 M60 70 Q130 60 200 70 M60 80 Q130 70 200 80 M400 70 Q470 60 540 70 M400 80 Q470 70 540 80')
A['hanoi'] = svg(
    'M260 88 V60 H340 V88 M250 60 Q300 50 350 60 M270 48 Q300 40 330 48 M276 48 V60 M324 48 V60 M286 40 V48 M314 40 V48 M280 40 H320 M292 40 L300 30 L308 40',
    'M180 88 Q240 80 260 88 M340 88 Q360 80 420 88 ' + ' '.join(arch(272+i*20, 288+i*20, 88, 74) for i in range(3)))
A['dubai'] = svg(
    'M290 88 V50 L294 50 V30 L297 30 V12 L300 2 L303 12 V30 L306 30 V50 L310 50 V88',
    'M420 88 Q420 30 450 20 Q440 50 470 88 M450 20 V88 M200 88 V58 H230 V88 M340 88 V48 H370 V88 M370 88 V60 H400 V88')
A['tiflis'] = svg(
    'M100 80 Q200 60 300 74 Q400 88 500 70',
    'M100 84 Q200 64 300 78 Q400 92 500 74 ' + ' '.join(f'M{x} 80 V{y}' for x, y in [(140, 72), (220, 66), (300, 74), (380, 82), (460, 72)]) + ' M380 40 V28 H400 V40 M380 34 H420 V42 M440 44 V20 M436 24 H444')
A['baku'] = svg(
    'M230 88 V50 Q230 20 252 6 Q262 30 262 50 V88 M282 88 V40 Q282 12 304 0 Q314 24 314 40 V88 M334 88 V52 Q334 24 354 10 Q364 32 364 52 V88',
    vlines([246, 298, 349], 56, 84) + ' M150 88 V60 H190 V88 M400 88 V64 H460 V88 M410 64 V52 H440 V64')
# --- Africa & Oceania ---
A['kapstadt'] = svg(
    'M140 88 L200 40 H400 L460 88',
    'M120 88 L140 76 M200 40 L210 52 M250 40 V46 M320 40 V48 M400 40 L390 52 M470 88 L500 70 L540 88 M60 88 L100 72 L130 88')
A['zanzibar'] = svg(
    'M240 80 Q300 92 360 80 L356 72 H244 Z M300 72 V20 M300 22 Q340 40 330 70 H300',
    'M160 88 V46 M160 46 Q136 38 124 44 M160 46 Q184 36 196 42 M160 46 Q148 30 138 28 M160 46 Q174 30 184 28 M60 88 Q120 82 200 88 M400 88 Q470 82 540 88')
A['sidney'] = svg(
    'M200 88 Q220 50 250 40 Q248 70 256 88 M240 88 Q262 44 296 34 Q290 70 298 88 M286 88 Q310 50 340 44 Q332 72 338 88',
    'M190 88 H350 M380 88 Q450 30 520 88 M380 72 H520 ' + vlines(range(400, 510, 14), 56, 72))
A['queenstown'] = svg(
    'M60 88 L140 30 L200 60 L260 20 L330 64 L400 34 L470 70 L540 40',
    'M60 88 Q300 76 540 88 M240 70 L360 30 M300 52 V58 H312 V52 Z M140 30 L150 40 L160 36 M260 20 L272 32 L280 28')

# Old drawings: read them from the git history file passed in.
old = json.loads(subprocess.check_output(['node', '-e', '''
const vm=require("vm"),fs=require("fs");const c={};
vm.runInNewContext(fs.readFileSync(process.argv[1],"utf8")+";this.D=DESTINATIONS",c);
const o={};for(const[k,v]of Object.entries(c.D))o[k]=v.hero;process.stdout.write(JSON.stringify(o));
''', sys.argv[1]]))
for k, v in old.items():
    A.setdefault(k, v)

out = '/* City line drawings, 600x90. The first 36 come from the original app; the rest follow the same style. Generated by tools/city_art.py. */\nconst CITY_ART = {\n'
out += ',\n'.join(f'  {k}: {json.dumps(v, ensure_ascii=False)}' for k, v in A.items()) + '\n};\n'
open(sys.argv[2], 'w').write(out)
print(len(A), 'drawings')
