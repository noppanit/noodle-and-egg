#!/usr/bin/env python3
"""Draw the cast and the key scene in either style, as standalone SVG. No dependencies.

    python3 src/draw.py scholar  --style ink    --out scholar.svg
    python3 src/draw.py sidekick --style color  --mood worried --out sidekick.svg
    python3 src/draw.py scene    --style color  --out scene.svg

Figures use local coordinates: feet at (0, 0), up is negative y, facing right.
Each shape is (path, role). Roles map to colors in STYLES, so one drawing serves both styles.
"""
import argparse
import sys

SCHOLAR = [('M-28-124H-8L-10-8H-24ZM12-124H32L28-8H14Z', 'leg'),
 ('M-30-70H-6V-56H-30ZM10-70H34V-56H10ZM-29-42H-7V-28H-29ZM11-42H33V-28H11Z', 'scarf'),
 ('M-34-18H-6Q14-8 12 4H-38ZM10-18H36Q74-14 72 4H6Z', 'shoe'),
 ('M-8-344H24V-240H-8Z', 'skin'),
 ('M-20-300Q-90-304-128-262L-150-284Q-100-340-14-326Z', 'scarf'),
 ('M-46-108C-50-200-28-264 8-264C44-264 56-200 58-108Q4-94-46-108Z', 'coat'),
 ('M-20-274Q8-258 40-274V-252Q8-236-20-252ZM-17-298Q8-284 36-298V-277Q8-262-17-277ZM-14-322Q8-308 '
  '32-322V-301Q8-287-14-301Z',
  'scarf'),
 ('M-92-432L58-482L62-470L-88-420ZM-66-484L36-420L29-409L-73-473Z', 'pencil'),
 ('M-34-366C-70-380-78-420-52-430C-84-462-40-500-14-470C0-500 44-486 34-456C60-446 58-414 46-398L-18-368Z',
  'hair'),
 ('M-32-368C-34-412 58-414 56-372C72-372 90-360 86-344C82-332 66-332 50-338C40-308-30-312-32-368Z', 'skin'),
 ('M14-244C40-184 88-190 96-236C98-262 108-276 118-292L134-280C122-262 118-250 116-226C108-152 24-146 4-214Z',
  'coat2'),
 ('M111 -290a15 14 0 1 0 30 0a15 14 0 1 0 -30 0Z', 'skin')]

SIDEKICK = [('M-104-196C-124-236-116-272-100-274C-88-270-88-232-90-196ZM-80-196C-82-240-66-276-54-272C-44-262-54-226-64-196Z',
  'paper'),
 ('M-124-180Q-126-204-104-204H-46V-56H-104Q-124-56-124-74Z', 'bag'),
 ('M-28-60H-16V-6H-28ZM18-60H30V-6H18Z', 'leg'),
 ('M-52-6Q-52-26-28-24H-10Q2-14 0 4H-52ZM10-24H34Q66-22 66 4H8Z', 'shoe'),
 ('M-8-280L-16-326H4L10-280Z', 'scarf'),
 ('M-74-50C-104-190-52-276 4-276C64-276 104-190 78-50Q0-32-74-50Z', 'skin'),
 ('M-84-150Q0-116 88-146C92-110 84-76 78-50Q0-32-74-50C-82-84-86-118-84-150Z', 'coat'),
 ('M-62-232C-50-304 48-314 70-232Q4-262-62-232Z', 'hat'),
 ('M-28 -342a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z', 'paper'),
 ('M4-124C40-116 62-140 68-176L90-166C86-104 40-82 2-92Z', 'coat2'),
 ('M66 -180a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z', 'skin')]

# eyes: outline path of the eyeballs; pupils: centers
FACES = {
    "scholar": {"eyes": 'M2-372m-26 0a26 26 0 1 0 52 0a26 26 0 1 0-52 0M44-364m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0',
                "pupils": [(10, -366), (48, -361)],
                "moods": {"happy": 'M2-334Q22-322 42-332', "stern": "M2-328H42", "thrilled": "M0-336Q22-304 44-334Z"}},
    "sidekick": {"eyes": 'M-6-212m-19 0a19 19 0 1 0 38 0a19 19 0 1 0-38 0M54-214m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0',
                 "pupils": [(0, -210), (56, -212)],
                 "moods": {"happy": 'M-16-178Q12-158 38-174', "worried": "M-14-168Q10-190 34-168"}},
}
# ink hatching: inside the clothes, on the side facing away from the light
HATCH = {'scholar': 'M-32-214L-4-206L-14-114Q-32-116-43-121Z',
         'sidekick': 'M-80-138L-46-132L-42-46L-68-56Q-82-96-80-138Z'}
LENS_HANDLE = 'M78-184L70-196'
LENS = 'M32 -216a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z'

# A role missing from a palette stays unfilled paper (used by the ink style).
STYLES = {
    "ink": {'ink': '#2B2A8C',
 'glow': '#D9C8FB',
 'background': '#FBFAF5',
 'wall': '#FBFAF5',
 'ground': '#FBFAF5',
 'door': '#FBFAF5',
 'steps': '#FBFAF5',
 'scholar': {'scarf': '#8FD6A8',
             'coat': '#FF9A9A',
             'coat2': '#FF9A9A',
             'hair': '#2B2A8C',
             'shoe': '#2B2A8C',
             'pencil': '#C9B2F5'},
 'sidekick': {'bag': '#C9B2F5',
              'coat': '#A5C8FA',
              'coat2': '#A5C8FA',
              'hat': '#8FD6A8',
              'shoe': '#2B2A8C',
              'skin': '#EBC7A6'}},
    "color": {'ink': '#170C45',
 'glow': '#FFD87A',
 'background': '#3B2391',
 'wall': '#4A2FAB',
 'ground': '#1D6B4F',
 'door': '#FFD87A',
 'steps': '#F39A4A',
 'scholar': {'leg': '#1F3FA8',
             'shoe': '#170C45',
             'scarf': '#3CCB8A',
             'coat': '#EF3E56',
             'coat2': '#FF6678',
             'hair': '#1F3FA8',
             'skin': '#FFE3CF',
             'pencil': '#FFD87A'},
 'sidekick': {'paper': '#FFF8E8',
              'bag': '#A678F2',
              'leg': '#170C45',
              'shoe': '#170C45',
              'coat': '#3F86FF',
              'coat2': '#6BA3FF',
              'skin': '#B9754F',
              'hat': '#EF3E56',
              'scarf': '#FFF8E8'}},
}
PAPER = "#FBFAF5"
PAGE = "#FFFDF5"  # the page, in both styles
HALO = "#FFE08A"  # the radial glow behind the page, color only
SHADOW = "#2A1020"  # drop shadow, color only
RED_PEN = "#D9304A"  # stamps and corrections
PARTS = {"scholar": SCHOLAR, "sidekick": SIDEKICK}
SIZE = {"scholar": (-165, -500, 320, 520), "sidekick": (-140, -380, 250, 400)}


class Pen:
    """Draws in one style. `uid` keeps ids unique when several SVGs share a page."""

    def __init__(self, style, uid="a"):
        if style not in STYLES:
            raise ValueError(f"unknown style {style!r}; use one of {sorted(STYLES)}")
        self.style, self.pal, self.uid, self.n = style, STYLES[style], uid, 0

    def defs(self):
        """The filters and patterns this style needs. Put them once at the top of the SVG."""
        u = self.uid
        if self.style == "ink":
            return (
                f'<defs><filter id="{u}-rough" x="-20%" y="-20%" width="140%" height="140%">'
                '<feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="7"/>'
                '<feDisplacementMap in="SourceGraphic" scale="9"/></filter>'
                f'<pattern id="{u}-hatch" width="9" height="9" patternUnits="userSpaceOnUse" '
                f'patternTransform="rotate(-50)"><path d="M0 4H9" stroke="{self.pal["ink"]}" stroke-width="2"/>'
                '</pattern></defs>'
            )
        return (
            f'<defs><filter id="{u}-lift" x="-30%" y="-30%" width="160%" height="160%">'
            f'<feDropShadow dx="5" dy="7" stdDeviation="3" flood-color="{SHADOW}" flood-opacity=".38"/></filter>'
            f'<radialGradient id="{u}-glow"><stop offset="0" stop-color="{HALO}" stop-opacity=".75"/>'
            f'<stop offset="1" stop-color="{HALO}" stop-opacity="0"/></radialGradient></defs>'
        )

    def shape(self, d, fill):
        """One shape, finished the way the style demands."""
        ink = self.pal["ink"]
        if self.style == "ink":
            wash = f'<path d="{d}" fill="{fill}" transform="translate(6 5)" opacity=".85"/>' if fill else ""
            return (f'<path d="{d}" fill="{PAPER}"/>{wash}'
                    f'<path d="{d}" fill="none" stroke="{ink}" stroke-width="3.5" stroke-linejoin="round"/>'
                    f'<path d="{d}" fill="none" stroke="{ink}" stroke-width="1.6" '
                    'transform="translate(2 -2) rotate(.6)" opacity=".7"/>')
        self.n += 1
        cid = f"{self.uid}-c{self.n}"
        return (f'<g filter="url(#{self.uid}-lift)"><clipPath id="{cid}"><path d="{d}"/></clipPath>'
                f'<g clip-path="url(#{cid})"><path d="{d}" fill="{self.pal["glow"]}"/>'
                f'<path d="{d}" fill="{fill or PAPER}" transform="translate(-6 2)"/></g>'
                f'<path d="{d}" fill="none" stroke="{ink}" stroke-width="4" stroke-linejoin="round"/></g>')

    def figure(self, name, mood="happy", lens=False, x=0, y=0, scale=1, flip=False):
        """A cast member. The light must come from the side it faces (color style)."""
        if name not in PARTS:
            raise ValueError(f"unknown character {name!r}; use one of {sorted(PARTS)}")
        face = FACES[name]
        if mood not in face["moods"]:
            raise ValueError(f"{name} has no mood {mood!r}; use one of {sorted(face['moods'])}")
        if lens and name != "sidekick":
            raise ValueError("only the sidekick carries the magnifying glass")
        if scale <= 0:
            raise ValueError("scale must be positive; use flip to mirror")
        ink, pal = self.pal["ink"], self.pal[name]
        g = "".join(self.shape(d, pal.get(role)) for d, role in PARTS[name])
        g += f'<path d="{face["eyes"]}" fill="#fff" fill-opacity=".85" stroke="{ink}" stroke-width="4.5"/>'
        pupils = face["pupils"]
        if lens:
            g += (f'<path d="{LENS_HANDLE}" stroke="{ink}" stroke-width="9" stroke-linecap="round"/>'
                  f'<path d="{LENS}" fill="#fff" fill-opacity=".9" stroke="{ink}" stroke-width="5"/>'
                  f'<circle cx="59" cy="-215" r="11" fill="{ink}"/>')
            pupils = pupils[:1]
        g += "".join(f'<circle cx="{a}" cy="{b}" r="5" fill="{ink}"/>' for a, b in pupils)
        mouth = face["moods"][mood]  # an open mouth (closed path) is filled, so the tooth shows
        g += f'<path d="{mouth}" fill="{ink if mouth.endswith("Z") else "none"}" stroke="{ink}" stroke-width="4.5" stroke-linecap="round"/>'
        if name == "sidekick":  # periscope pupil, fang, living backpack
            bag = ink if self.style == "ink" else PAGE
            g += (f'<circle cx="0" cy="-342" r="10" fill="{ink}"/>'
                  f'<path d="M2-168l5 14 9-11Z" fill="#fff" stroke="{ink}" stroke-width="3"/>'
                  f'<g fill="none" stroke="{bag}" stroke-width="5" stroke-linecap="round">'
                  '<path d="M-113-154v1M-94-154v1" stroke-width="13"/><path d="M-115-126l7 6 7-6 7 6"/></g>')
        else:  # one tooth
            g += f'<path d="M18-326l1 13 10-2 1-13Z" fill="#fff" stroke="{ink}" stroke-width="3"/>'
        if self.style == "ink":
            g = (f'<g filter="url(#{self.uid}-rough)">{g}'
                 f'<path d="{HATCH[name]}" fill="url(#{self.uid}-hatch)" opacity=".55"/></g>')
        return f'<g transform="translate({x} {y}) scale({-scale if flip else scale} {scale})">{g}</g>'

    def backdrop(self, light=(980, 400)):
        """Empty 1280x720 stage. In color, `light` is where the page glows; ink has no glow."""
        p, u, ink = self.pal, self.uid, self.pal["ink"]
        a = f'<rect width="1280" height="720" fill="{p["background"]}"/>'
        if self.style == "ink":
            return a + (f'<path d="M0 604Q400 594 1280 606" fill="none" stroke="{ink}" stroke-width="4" '
                        f'stroke-linejoin="round" filter="url(#{u}-rough)"/>')
        lift = f'filter="url(#{u}-lift)"'
        return a + (f'<g {lift}><path d="M560 0H1280V640H760Q520 420 560 0Z" fill="{p["wall"]}"/></g>'
                    f'<g {lift}><path d="M0 600Q400 580 1280 604V720H0Z" fill="{p["ground"]}"/></g>'
                    f'<circle cx="{light[0]}" cy="{light[1]}" r="380" fill="url(#{u}-glow)" opacity=".6"/>')

    def scene(self):
        """The key scene, 1280x720: the pair open a page like a door."""
        p, u, ink = self.pal, self.uid, self.pal["ink"]
        color = self.style == "color"
        line = f'stroke="{ink}" stroke-width="4" stroke-linejoin="round"'
        rough = "" if color else f'filter="url(#{u}-rough)"'
        lift = f'filter="url(#{u}-lift)"' if color else ""
        a = self.backdrop()
        if color:
            a += f'<path d="M890 604H1080L1010 720H560Z" fill="{p["glow"]}" opacity=".55"/>'
        else:
            a += f'<path d="M770 720L890 604H1110L1130 720Z" fill="{p["glow"]}" opacity=".5" {rough}/>'
        a += f'<g {rough}><g {lift}><path d="M890 160H1080V606H890Z" fill="{p["door"]}" {line}/></g>'
        for i in range(6):
            x, y = 905 + i * 29, 606 - i * 44
            fill = p["steps"] if i % 2 == 0 or not color else p["glow"]
            a += f'<path d="M{x} {y}H1080V{y - 44}H{x}Z" fill="{fill}" {line}/>'
        a += ('<path d="M930 205l6 16 16 6-16 6-6 16-6-16-16-6 16-6ZM990 262l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z'
              f'M1025 190l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" fill="{p["steps"] if color else ink}"/>'
              f'<g {lift}><path d="M1080 160L1218 112V664L1080 606Z" fill="{PAGE}" {line}/>'
              f'<path d="M1168 129L1218 112V186Z" fill="{p["scholar"]["scarf"]}" {line}/></g>'
              '<path d="M1104 232L1190 212M1104 282L1190 270M1104 332L1190 328M1104 382L1160 384M1104 432L1190 442'
              f'M1104 482L1190 500" stroke="{ink}" stroke-width="7" stroke-linecap="round" opacity=".6"/></g>')
        a += self.figure("sidekick", lens=True, x=520, y=620, scale=1.06)
        a += self.figure("scholar", x=742, y=620, scale=1.06)
        return a


def document(body, box, label):
    x, y, w, h = box
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{x} {y} {w} {h}" '
            f'role="img" aria-label="{label}">{body}</svg>\n')


def main(argv=None):
    ap = argparse.ArgumentParser(description="Draw the cast or the key scene as SVG.")
    ap.add_argument("subject", choices=["scholar", "sidekick", "scene"])
    ap.add_argument("--style", choices=sorted(STYLES), default="color")
    ap.add_argument("--mood", default="happy")
    ap.add_argument("--lens", action="store_true", help="sidekick only: hold the magnifying glass")
    ap.add_argument("--flip", action="store_true", help="face left")
    ap.add_argument("--uid", default="a", help="id prefix; make it unique per SVG on one page")
    ap.add_argument("--out", help="file to write; standard output if omitted")
    o = ap.parse_args(argv)
    try:
        pen = Pen(o.style, o.uid)
        if o.subject == "scene":
            svg = document(pen.defs() + pen.scene(), (0, 0, 1280, 720),
                           "Two odd explorers open a giant page like a door")
        else:
            x, y, w, h = SIZE[o.subject]
            box = (-x - w, y, w, h) if o.flip else (x, y, w, h)
            fig = pen.figure(o.subject, o.mood, o.lens, flip=o.flip)
            svg = document(pen.defs() + fig, box, f"The {o.subject}, {o.mood}")
        if o.out:
            with open(o.out, "w", encoding="utf-8") as f:
                f.write(svg)
        else:
            sys.stdout.write(svg)
    except (ValueError, OSError) as e:
        ap.exit(2, f"error: {e}\n")


if __name__ == "__main__":
    main()
