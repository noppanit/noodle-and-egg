#!/usr/bin/env python3
"""A second scene, to copy when you compose your own: the page is a tent.

    python3 examples/tent.py --style ink --out tent.svg
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src"))
from draw import PAGE, STYLES, Pen, document  # noqa: E402

LABEL = "The scholar holds up a giant page like a tent while the sidekick inspects it"


def tent(pen):
    p, u, ink = pen.pal, pen.uid, pen.pal["ink"]
    color = pen.style == "color"
    line = f'stroke="{ink}" stroke-width="4" stroke-linejoin="round"'
    finish = f'filter="url(#{u}-{"lift" if color else "rough"})"'

    # 1. Stage, with the light where the page is.
    art = pen.backdrop(light=(640, 420))
    # 2. Light spilling out of the page onto the floor.
    art += f'<path d="M560 616H720L800 720H480Z" fill="{p["glow"]}" opacity=".55"/>'
    # 3. The page: pale, a folded green corner, thick lines instead of words.
    art += (f'<g {finish}><path d="M640 236L872 616H408Z" fill="{PAGE}" {line}/>'
            f'<path d="M640 372L724 616H556Z" fill="{p["door"]}" {line}/>'
            f'<path d="M838 560L872 616H798Z" fill="{p["scholar"]["scarf"]}" {line}/>'
            '<path d="M606 330L532 452M574 432L478 590M560 500L520 590M674 330L748 452M706 432L782 556" '
            f'fill="none" stroke="{ink}" stroke-width="7" stroke-linecap="round" opacity=".6"/>'
            # 4. The rope that holds it all up, and ends in the scholar's hand.
            f'<path d="M640 238Q760 330 846 316" fill="none" stroke="{ink}" stroke-width="5" stroke-linecap="round"/></g>')
    # 5. The cast, both facing the light.
    art += pen.figure("sidekick", lens=True, x=290, y=620, scale=1.06)
    art += pen.figure("scholar", mood="thrilled", x=980, y=620, scale=1.06, flip=True)
    return art


def svg(style, uid="tent"):
    pen = Pen(style, uid)
    return document(pen.defs() + tent(pen), (0, 0, 1280, 720), LABEL)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--style", choices=sorted(STYLES), default="color")
    ap.add_argument("--out", help="file to write; standard output if omitted")
    o = ap.parse_args()
    if o.out:
        with open(o.out, "w", encoding="utf-8") as f:
            f.write(svg(o.style))
    else:
        sys.stdout.write(svg(o.style))
