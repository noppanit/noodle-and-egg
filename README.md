# Noodle and Egg

An open source cartoon style, named after its noodle-necked scholar and egg-shaped sidekick, where rough ideas are ink sketches and finished ideas are in full color.

| Rough | Finished |
|---|---|
| ![Two odd explorers open a giant page like a door, drawn in ink](examples/scene-ink.png) | ![The same scene in full color, lit by the page](examples/scene-color.png) |

- **[design.md](design.md)**: the full guide, written so a person or an AI agent can build more in this style
- **[src/draw.py](src/draw.py)**: draws the characters and the scene as SVG, with no dependencies
- **[slides/](slides)**: source of a five-slide sample deck
- **[examples/](examples)**: ready-made SVG and PNG art

```sh
python3 src/draw.py sidekick --style color --lens --out sidekick.svg
```

The art and code were made with Claude. Fonts are not included; the slides link to Bricolage Grotesque, Figtree and Caveat Brush on Google Fonts.

## License

[MIT](LICENSE), for the code, art and writing.
