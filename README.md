<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="examples/scene-color.png">
  <img src="docs/hero.svg" width="100%" alt="An ink sketch of a noodle-necked scholar and an egg-shaped sidekick opening a giant page like a door. A circle opens and the scene turns to full color, lit by the page.">
</picture>

# Noodle and Egg

[![Tests](https://img.shields.io/github/actions/workflow/status/noppanit/noodle-and-egg/test.yml?branch=main&label=tests)](https://github.com/noppanit/noodle-and-egg/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/github/license/noppanit/noodle-and-egg?color=3B2391)](LICENSE)
[![Python 3.9 or later](https://img.shields.io/badge/python-3.9%2B-3F86FF)](src/draw.py)
[![No dependencies](https://img.shields.io/badge/dependencies-none-1D6B4F)](src/draw.py)
[![Agent skill](https://img.shields.io/badge/agent%20skill-SKILL.md-EF3E56)](SKILL.md)

An original cartoon style that your AI agent can draw in: two characters, one glowing page, and rules that keep other people's styles out.

Rough ideas are ink sketches. Finished ideas are in full color. The drawings are code, so an agent reuses the exact characters instead of guessing at them.

## Give it to your agent

The repository is a skill. For Claude Code, clone it into your skills folder:

```sh
git clone https://github.com/noppanit/noodle-and-egg ~/.claude/skills/noodle-and-egg
```

Then ask for a drawing:

> Draw the sidekick worrying about a deadline, in the Noodle and Egg style.

For any other agent, point it at [SKILL.md](SKILL.md).

## Draw by hand

```sh
python3 src/draw.py sidekick --style color --lens --out sidekick.svg
python3 src/draw.py scene --style ink --out scene.svg
python3 src/check.py sidekick.svg scene.svg
```

The first two write SVG files. The last one checks them against the style: palette, one state per picture, no embedded images.

## The cast

![The scholar happy, stern and thrilled, then the sidekick happy, worried and with a magnifying glass, in ink](docs/cast-ink.svg)
![The same six poses in full color](docs/cast-color.svg)

**The scholar** is tall, thin and over-prepared. **The sidekick** is round, small and nosy, and carries a lunch sack that is alive.

## Make a new scene

Here the page becomes a tent. It took one short file, [examples/tent.py](examples/tent.py), which is a good one to copy.

| Rough | Finished |
|---|---|
| ![The scholar holds up a page like a tent while the sidekick inspects it, in ink](examples/tent-ink.png) | ![The same tent scene in full color, glowing from inside](examples/tent-color.png) |

It works for slides too. These two are from the sample deck in [slides/](slides). A process moves from ink to color:

![Four panels that move from an ink question to a finished color paper](docs/slide-journey.png)

A dramatic moment gets the whole stage:

![The scholar stamps "Revise!" on a page while the sidekick worries](docs/slide-review.png)

## Keeping it original

Agents drift toward styles they have seen. This project pushes back in three ways:

- **Fixed characters.** The cast lives in code, so it can't slide into someone else's design.
- **A checker.** [src/check.py](src/check.py) rejects stray colors, embedded images and links to other files.
- **A review.** [ORIGINALITY.md](ORIGINALITY.md) is the routine for anything new, from a silhouette test to an image search.

None of this proves that a drawing is unique. A person still has to look.

## What's inside

| Path | What it is |
|---|---|
| [design.md](design.md) | The full style guide: color, type, cast, layout, motion |
| [SKILL.md](SKILL.md) | Instructions for an agent |
| [ORIGINALITY.md](ORIGINALITY.md) | How to keep new work original |
| [src/](src) | The drawing code and the style checker |
| [examples/](examples) | Ready-made SVG and PNG art |
| [slides/](slides) | Source of a five-slide sample deck |
| [animations/](animations) | Two animated, voiced stories, and a guide to making another |

## Contributing

New scenes, moods and props are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE), for the code, art and writing. The art and code were made with Claude. Fonts are not included; the slides link to Bricolage Grotesque, Figtree and Caveat Brush on Google Fonts.
