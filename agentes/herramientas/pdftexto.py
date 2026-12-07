import re, sys, zlib
data = open(sys.argv[1], 'rb').read()
for m in re.finditer(rb'stream\r?\n(.*?)endstream', data, re.S):
    try:
        t = zlib.decompress(m.group(1))
    except Exception:
        continue
    parts = re.findall(rb'\((.*?)(?<!\\)\)|<([0-9A-Fa-f]+)>', t)
    out = []
    for a, h in parts:
        out.append(a.decode('latin1') if a else bytes.fromhex(h.decode()).decode('latin1', 'replace'))
    print('---', len(t)); print(''.join(out)[:3000] if out else t[:300])
