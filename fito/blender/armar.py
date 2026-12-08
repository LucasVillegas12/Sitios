# Une cuadros + voz + subtítulos animados (ASS) en el mp4 final. Uso: python3 armar.py plan.json carpeta_voz carpeta_cuadros salida.mp4
import json, re, subprocess, sys
plan = json.load(open(sys.argv[1])); VOZ, CU, OUT = sys.argv[2:5]
ac = plan.get('acento', [1, .55, .2]); col = '&H00%02X%02X%02X&' % tuple(int(c * 255) for c in ac[::-1])
def ts(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h}:{m:02d}:{s:05.2f}'
ev = []
for p in plan['partes']:
    pal = p['texto'].split(); trozos = []; i = 0
    while i < len(pal):
        n = 3 if len(pal) - i != 4 else 2
        tr = pal[i:i + n]; i += n
        if i < len(pal) and re.search(r'[.,;:?!…]$', tr[-1]) is None and len(tr) < 4 and len(pal) - i == 1: tr.append(pal[i]); i += 1
        trozos.append(' '.join(tr))
    tot = sum(len(t) for t in trozos); t0 = p['de']
    claves = [c.lower() for c in p.get('clave', [])]
    for t in trozos:
        d = (p['a'] - p['de']) * len(t) / tot; txt = t
        for c in claves:
            txt = re.sub(re.escape(c), lambda m: '{\\c' + col + '}' + m.group(0) + '{\\c&H00FFFFFF&}', txt, flags=re.I)
        ev.append(f'Dialogue: 0,{ts(t0)},{ts(t0 + d)},S,,0,0,0,,{{\\fscx70\\fscy70\\t(0,140,\\fscx100\\fscy100)\\fad(60,40)}}{txt.upper()}')
        t0 += d
ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Montserrat ExtraBold,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,1,0,1,7,4,2,80,80,520,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n'
open('subs.ass', 'w').write(ass)
ins, fil = [], []
for k, p in enumerate(plan['partes']):
    ins += ['-i', f"{VOZ}/{p['archivo']}"]; ms = int(p['de'] * 1000); fil.append(f'[{k + 1}:a]adelay={ms}|{ms}[a{k}]')
n = len(plan['partes'])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0,loudnorm=I=-14:TP=-1[a]')
fil.append('[0:v]ass=subs.ass[v]')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'{CU}/%04d.png', *ins, '-filter_complex', ';'.join(fil),
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
