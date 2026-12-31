#!/usr/bin/env python3
"""Rebuild every committed SVG from the drawing code.

    python3 tools/build_art.py           write the files
    python3 tools/build_art.py --check   fail if any file is out of date
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, "src"), os.path.join(ROOT, "examples")]
import tent  # noqa: E402
from draw import SIZE, Pen, document  # noqa: E402

SCENE = "Two odd explorers open a giant page like a door"
MOODS = [("scholar", {"mood": "happy"}), ("scholar", {"mood": "stern"}), ("scholar", {"mood": "thrilled"}),
         ("sidekick", {"mood": "happy"}), ("sidekick", {"mood": "worried"}), ("sidekick", {"lens": True})]


def single(name, style):
    pen = Pen(style, name[1] + style)
    fig = pen.figure(name, lens=name == "sidekick")
    return document(pen.defs() + fig, SIZE[name], f"The {name}, happy")


def key_scene(style):
    pen = Pen(style, "s" + style)
    return document(pen.defs() + pen.scene(), (0, 0, 1280, 720), SCENE)


def cast(style):
    """Every pose in a row."""
    pen = Pen(style, "m" + style)
    body = f'<rect width="1840" height="580" fill="{pen.pal["background"]}"/>'
    if style == "color":
        body += f'<path d="M0 516Q700 500 1840 520V580H0Z" fill="{pen.pal["ground"]}"/>'
    else:
        body += (f'<path d="M0 530Q700 522 1840 532" fill="none" stroke="{pen.pal["ink"]}" stroke-width="4" '
                 f'filter="url(#{pen.uid}-rough)"/>')
    for i, (name, pose) in enumerate(MOODS):
        body += pen.figure(name, x=[190, 521, 852, 1167, 1435, 1703][i], y=545, **pose)
    return document(pen.defs() + body, (0, 0, 1840, 580),
                    "The scholar happy, stern and thrilled; the sidekick happy, worried and with a magnifying glass")


def hero():
    """The ink scene, then a circle opens once to reveal the color scene.

    The resting state is the finished color scene, so still exports and
    reduced-motion viewers get a complete picture.
    """
    ink, color = Pen("ink", "hi"), Pen("color", "hc")
    body = ('<style>#open{transform-origin:810px 380px}'
            '@media (prefers-reduced-motion:no-preference){'
            '#open{animation:open 1100ms cubic-bezier(.2,.7,.2,1) 1800ms backwards}}'
            '@keyframes open{from{transform:scale(0)}}</style>'
            '<clipPath id="reveal"><circle id="open" cx="810" cy="380" r="580"/></clipPath>')
    body += ink.defs() + ink.scene() + f'<g clip-path="url(#reveal)">{color.defs() + color.scene()}</g>'
    return document(body, (340, 80, 940, 600), "An ink sketch of two odd explorers opening a page like a door turns "
                    "into the finished scene in full color")


def files():
    out = {"docs/hero.svg": hero()}
    for style in ("ink", "color"):
        out[f"examples/scene-{style}.svg"] = key_scene(style)
        out[f"examples/tent-{style}.svg"] = tent.svg(style, "t" + style)
        out[f"docs/cast-{style}.svg"] = cast(style)
        for name in ("scholar", "sidekick"):
            out[f"examples/{name}-{style}.svg"] = single(name, style)
    return out


def main(argv):
    if argv not in ([], ["--check"]):
        print(__doc__.strip())
        return 2
    stale = []
    for path, svg in files().items():
        full = os.path.join(ROOT, path)
        if argv:
            try:
                with open(full, encoding="utf-8") as f:
                    same = f.read() == svg
            except OSError:
                same = False
            if not same:
                stale.append(path)
        else:
            with open(full, "w", encoding="utf-8", newline="\n") as f:
                f.write(svg)
            print(path)
    if stale:
        print("Out of date. Run python3 tools/build_art.py and commit:\n  " + "\n  ".join(stale))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
