#!/usr/bin/env python3
"""Check that an SVG follows the Noodle and Egg style. No dependencies.

    python3 src/check.py my-scene.svg [more.svg ...]

It catches what a machine can see: colors outside the palette, ink and color mixed in one
picture, embedded images, links to other files, words drawn as art, and stray gradients.
It cannot tell whether a drawing resembles someone else's. ORIGINALITY.md covers that part.
"""
import re
import sys
import xml.etree.ElementTree as ET

from draw import HALO, LILAC, PAGE, PAPER, RED_PEN, SHADOW, STYLES

PAINT = ("fill", "stroke", "stop-color", "flood-color", "lighting-color", "color")
BANNED = {
    "image": "embedded image: draw it as paths instead",
    "feImage": "embedded image: draw it as paths instead",
    "foreignObject": "foreignObject: only plain SVG shapes are allowed",
    "script": "script: drawings must not run code",
    "text": "text: keep words outside the drawing, as real text",
    "linearGradient": "linear gradient: fills are flat",
}


def _hexes(value):
    if isinstance(value, dict):
        return {c for v in value.values() for c in _hexes(v)}
    return {value.upper()}


SHARED = {c.upper() for c in (PAPER, PAGE, RED_PEN, "#FFFFFF")}
PALETTES = {name: _hexes(pal) for name, pal in STYLES.items()}
PALETTES["color"] |= {HALO.upper(), LILAC.upper(), SHADOW.upper()}
OUTLINES = {name: pal["ink"].upper() for name, pal in STYLES.items()}


def _paints(el):
    """Every (property, value) that puts color on an element, from attributes and inline style."""
    for prop in PAINT:
        if el.get(prop):
            yield prop, el.get(prop).strip()
    for prop, value in re.findall(r"([\w-]+)\s*:\s*([^;]+)", el.get("style", "")):
        if prop in PAINT:
            yield prop, value.strip()


def _hex(value):
    """#RRGGBB in capitals, or None if the value is not a hex color."""
    if re.fullmatch(r"#[0-9a-fA-F]{3}", value):
        value = "#" + "".join(c * 2 for c in value[1:])
    return value.upper() if re.fullmatch(r"#[0-9a-fA-F]{6}", value) else None


def check(svg):
    """Return a sorted list of problems; empty means the drawing passes."""
    try:
        root = ET.fromstring(svg)
    except ET.ParseError as e:
        return [f"not valid SVG: {e}"]
    if root.tag.rpartition("}")[2] != "svg":
        return ["not an SVG: the outer element must be <svg>"]
    problems, used = set(), set()
    for el in root.iter():
        tag = el.tag.rpartition("}")[2] if isinstance(el.tag, str) else ""
        if tag in BANNED:
            problems.add(BANNED[tag])
        for key, value in el.attrib.items():
            if key.rpartition("}")[2] == "href" and not value.startswith("#"):
                problems.add("link to another file: a drawing must stand alone")
            if re.search(r"url\(\s*['\"]?(?!#|['\"])", value):
                problems.add("link to another file: a drawing must stand alone")
        for prop, value in _paints(el):
            if value in ("none", "transparent") or re.match(r"url\(\s*['\"]?#", value):
                continue
            color = _hex(value)
            if color is None:
                problems.add(f'{prop}="{value}": write colors as hex values from the palette')
            else:
                used.add(color)
        if tag == "style" and re.search(r"@import|url\(\s*['\"]?(?!#|['\"])", el.text or ""):
            problems.add("link to another file: a drawing must stand alone")
        if tag == "style" and re.search(r"(?:fill|stroke|color)\s*:", el.text or ""):
            problems.add("color set in a <style> block: put it on the shape so it can be checked")
        if tag == "radialGradient":
            stops = {(_hex(v) or v) for s in el for p, v in _paints(s) if p == "stop-color"}
            if stops - {HALO.upper()}:
                problems.add("radial gradient: only the glow behind the page may be one")
    known = SHARED.union(*PALETTES.values())
    problems |= {f"{c}: not in the palette (design.md, section 2)" for c in used - known}
    if set(OUTLINES.values()) <= used:
        problems.add("ink and color outlines in one picture: one picture holds one state")
    else:
        for name, other in (("ink", "color"), ("color", "ink")):
            if OUTLINES[name] in used:
                stray = (used & PALETTES[other]) - PALETTES[name] - SHARED
                problems |= {f"{c}: from the {other} palette, but this picture is {name}" for c in stray}
    return sorted(problems)


def main(paths):
    if not paths or paths[0] in ("-h", "--help"):
        print(__doc__.strip())
        return 0 if paths else 2
    failed = 0
    for path in paths:
        try:
            with open(path, encoding="utf-8") as f:
                problems = check(f.read())
        except (OSError, UnicodeDecodeError) as e:
            problems = [f"cannot read: {e}"]
        failed += bool(problems)
        print(f"{'FAIL' if problems else 'ok  '} {path}")
        for p in problems:
            print(f"       {p}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
