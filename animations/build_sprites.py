#!/usr/bin/env python3
"""Cut the cast into movable layers and draw the props, then write each story's sprites.js.

    python3 animations/build_sprites.py            # rebuild
    python3 animations/build_sprites.py --check    # fail if a committed file is out of date

Every sprite is drawn by src/draw.py: twice in ink, with different roughness, so the line can
wobble, and once in color. `box` is x, y, width, height in the sprite's own coordinates.
No dependencies.
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "src"))
from draw import FACES, PARTS, Pen  # noqa: E402

def lines(p,rows,c=None):
    return ''.join(f'<path d="M{a} {b}H{e}" stroke="{c or p.pal["ink"]}" stroke-width="8" stroke-linecap="round" opacity=".6"/>' for a,b,e in rows)
out={}
def add(name,box,fn):
    x,y,w,h=box; r={'box':box}
    for st,seeds in(('ink',(7,23)),('color',(7,))):
        r[st]=[]
        for s in seeds:
            p=Pen(st,'k'); body=fn(p); d=p.defs().replace('seed="7"',f'seed="{s}"')
            if st=='ink': body=f'<g filter="url(#k-rough)">{body}</g>'
            r[st].append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w*2}" height="{h*2}">{d}{body}</svg>')
    out[name]=r
def part(who,idx,extra=None):
    def f(p):
        pal=p.pal[who]
        g=''.join(p.shape(PARTS[who][i][0],pal.get(PARTS[who][i][1])) for i in idx)
        return g+(extra(p) if extra else '')
    return f
def face(who,mouth,pup=(0,0),shut=False):
    def f(p):
        k=p.pal['ink'];F=FACES[who];n=who=='scholar'
        if shut:
            g=(f'<path d="M-20-372Q2-354 24-372M32-364Q44-354 56-364" ' if n else '<path d="M-22-212Q-6-196 12-212M36-214Q54-198 72-214" ')+f'fill="none" stroke="{k}" stroke-width="5" stroke-linecap="round"/>'
        else:
            g=f'<path d="{F["eyes"]}" fill="#fff" stroke="{k}" stroke-width="4.5"/>'+''.join(f'<circle cx="{a+pup[0]}" cy="{b+pup[1]}" r="{5 if n else 6}" fill="{k}"/>' for a,b in F['pupils'])
        g+=f'<path d="{mouth}" fill="{k if mouth.endswith("Z") else "none"}" stroke="{k}" stroke-width="4.5" stroke-linecap="round"/>'
        t='M18-326l1 14 11-1-1-14Z' if n else 'M2-168l5 14 9-11Z'
        return g+f'<path d="{t}" fill="#fff" stroke="{k}" stroke-width="3"/>'
    return f
NB=[-175,-515,350,545]; EB=[-155,-390,280,420]
add('n_body',NB,part('scholar',range(0,7)))
add('n_head',NB,part('scholar',(7,8,9)))
add('n_arm',NB,part('scholar',(10,11)))
M=FACES['scholar']['moods']
for k,a in dict(happy=(M['happy'],),stern=(M['stern'],),thrilled=(M['thrilled'],(0,-4)),oh=('M12-330Q22-340 32-330Q22-306 12-330Z',(0,2)),down=(M['stern'],(2,9)),shut=(M['happy'],(0,0),True)).items(): add('n_f_'+k,NB,face('scholar',*a))
sack=lambda p:f'<g fill="none" stroke="{p.pal["ink"]}" stroke-width="5" stroke-linecap="round"><path d="M-114-184v1M-95-186v1" stroke-width="13"/><path d="M-113-160l7 6 7-6 7 6"/></g>'
add('e_sack',EB,part('sidekick',(0,1),sack))
add('e_scope',EB,part('sidekick',(4,8),lambda p:f'<circle cx="0" cy="-342" r="10" fill="{p.pal["ink"]}"/>'))
add('e_body',EB,part('sidekick',(2,3,5,6,7)))
add('e_arm',EB,part('sidekick',(9,10)))
S=FACES['sidekick']['moods']
flat='M-14-170H34'
for k,a in dict(happy=(S['happy'],),worried=(S['worried'],),flat=(flat,(-3,0)),up=(S['happy'],(4,-9)),shut=(S['happy'],(0,0),True),oh=('M-6-172Q10-184 26-172Q10-144-6-172Z',(0,-4))).items(): add('e_f_'+k,EB,face('sidekick',*a))
C={'ink':dict(wood='#C9B2F5',red='#FF9A9A',blue='#A5C8FA',green='#8FD6A8',lilac='#C9B2F5',dark='#A5C8FA',pg=None),
   'color':dict(wood='#1F3FA8',red='#EF3E56',blue='#6BA3FF',green='#3CCB8A',lilac='#A678F2',dark='#3B2391',pg='#FFFDF5')}
def prop(name,box,*shapes,extra=None):
    add(name,box,lambda p:''.join(p.shape(d,C[p.style][c]) for d,c in shapes)+(extra(p) if extra else ''))
prop('table',[-20,-20,460,260],('M30 20H52V220H30ZM368 20H390V220H368Z','wood'),('M0 0H420V24H0Z','green'))
prop('stool',[-80,-20,160,150],('M-46 16H-30L-40 118H-56ZM30 16H46L56 118H40Z','wood'),('M-60 0H60V20H-60Z','green'))
cup=[('M34-50C78-54 78-8 32-14V-26C56-22 56-42 34-38Z',),('M-36-64H36L28 0H-28Z',)]
for n,c in(('cup','red'),('cup2','lilac')): prop(n,[-60,-85,150,110],(cup[0][0],c),(cup[1][0],c))
prop('shards',[-110,-80,220,110],('M-80 0L-60-40L-34 0Z','red'),('M-24 0L-6-54L22-10L10 0Z','red'),('M34 0L52-34L84 0Z','red'))
prop('bowl',[-90,-70,180,90],('M-66-48H66Q58 0 24 0H-24Q-58 0-66-48Z','blue'))
prop('puddle',[-140,-40,280,70],('M-110 0C-120-26-60-14-40-22C0-36 40-12 70-20C110-28 130 6 90 12C40 22-90 22-110 0Z','green'))
win='M0 0H190V210H0Z'
prop('window',[-60,-40,310,290],(win,'blue'),('M-24-14H214V2H-24Z','wood'),extra=lambda p:f'<path d="M95 0V210M0 105H190" stroke="{p.pal["ink"]}" stroke-width="5"/>')
prop('curtains',[-60,-30,310,290],('M-22 0H58Q52 120 10 232H-30Q-14 110-22 0Z','red'),('M212 0H132Q138 120 180 232H220Q204 110 212 0Z','red'))
prop('flame',[-70,-150,140,170],('M0 0C-60-6-54-60-24-84C-22-60-12-60-8-70C-14-100 4-126 20-138C16-104 56-80 46-40C42-12 24 0 0 0Z','red'),('M2-4C-24-8-20-36-2-52C4-36 24-34 20-16C18-6 10-4 2-4Z','lilac'))
prop('page',[-150,-400,300,430],('M-120-370H120V0H-120Z','pg'),('M60-370H120V-306Z','green'))
prop('book',[-330,-250,660,290],('M-300-210H300V6H-300Z','red'),('M0-196Q-150-226-284-198V-10Q-150-38 0-8Z','pg'),('M0-196Q150-226 284-198V-10Q150-38 0-8Z','pg'))
prop('flap',[-10,-230,320,250],('M0-196Q150-226 284-198V-10Q150-38 0-8Z','pg'))
prop('note',[-60,-90,120,110],('M-44-70H44V0H-44Z','blue'),('M-36-64H36V-8H-36Z','pg'))
prop('sheet',[-75,-105,150,125],('M-55-85H55V0H-55Z','pg'),extra=lambda p:lines(p,[(-36,-60,30),(-36,-38,10),(-36,-18,34)]))
prop('sign',[-330,-120,660,240],('M-300-96H300V96H-300Z','pg'))
prop('board',[-170,-110,340,220],('M-145-88H145V88H-145Z','blue'))
prop('lamp',[-65,-75,130,150],('M-44-56H44V56H-44Z','pg'),('M14-56H44V-24Z','green'),extra=lambda p:lines(p,[(-26,-14,20),(-26,8,24),(-26,30,4)]))
prop('tee',[-110,-60,220,220],('M-90-40H90V20H30V130H-30V20H-90Z','lilac'))
prop('books',[-150,-420,300,440],*[(f'M{-110+o}-{(i+1)*56}H{110+o}V-{i*56}H{-110+o}Z',c) for i,(o,c) in enumerate(zip((0,14,-12,8,-6,16),('red','blue','green','lilac','blue','red')))],
 extra=lambda p:f'<g fill="#fff" stroke="{p.pal["ink"]}" stroke-width="5"><circle cx="-24" cy="-196" r="26"/><circle cx="36" cy="-196" r="18"/></g><g fill="{p.pal["ink"]}"><circle cx="-24" cy="-206" r="8"/><circle cx="36" cy="-204" r="7"/></g>')
prop('rooms',[-20,-340,520,370],('M0-310H480V-296H0ZM466-296H480V0H466ZM233-296H247V-236H233ZM0-296H14V-236H0Z','lilac'))
PERFECT_SCORE = list(out)  # everything above; props below belong to the softmax story
prop('bk',[-60,-80,120,100],('M-46-60H46V0H-46Z','lilac'),('M-46-14H46V0H-46Z','pg'))
prop('bigpage',[-380,-610,760,640],('M-360-595H360V0H-360Z','pg'),('M280-595H360V-515Z','green'))
prop('bagp',[-90,-190,180,210],('M-66-150L-50-172L-34-152L-14-174L6-152L26-172L44-150L64-168L72 0H-72Z','green'),extra=lambda p:f'<g fill="none" stroke="{p.pal["ink"]}" stroke-width="6" stroke-linecap="round"><path d="M-22-96v1M20-96v1" stroke-width="16"/><path d="M-26-56l13 9 13-9 13 9 13-9"/></g>')
SOFTMAX = [k for k in out if k[:2] in ("n_", "e_") or k in ("cup", "bowl", "bk", "bigpage", "bagp")]


def files():
    """Every generated file, as {path: text}."""
    result = {}
    for story, names in (("perfect-score", PERFECT_SCORE), ("softmax", SOFTMAX)):
        data = json.dumps({k: out[k] for k in names}, separators=(",", ":")).replace('],"', '],\n"')
        result[HERE / story / "sprites.js"] = f"window.SPRITES={data};\n"
    return result


def main(args):
    stale = 0
    for path, text in files().items():
        if "--check" in args:
            if not path.exists() or path.read_text(encoding="utf-8") != text:
                stale = 1
                print(f"out of date: {path.relative_to(HERE.parent)}")
        else:
            path.write_text(text, encoding="utf-8")
    return stale


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
