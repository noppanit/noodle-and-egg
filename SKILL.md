---
name: noodle-and-egg
description: Draw original cartoons in the Noodle and Egg style, as SVG. Use when asked for a cartoon, illustration, comic panel, slide art or diagram character in this style, for the scholar or the sidekick, for an animated explainer with these characters, or for a new character or scene that must not copy another artist's work.
license: MIT
---

# Draw in the Noodle and Egg style

Paths below are relative to this file. Everything runs on Python 3 with no packages to install.

## Steps

1. **Look first.** Open `examples/scene-ink.png` and `examples/scene-color.png`. Read `design.md`, sections 1 to 5.
2. **Pick the state.** Ink for a rough idea, a question or a draft. Color for something finished or proven. One picture holds one state.
3. **Reuse the cast.** Never redraw the scholar or the sidekick from a description; the code holds their exact shapes.

   ```sh
   python3 src/draw.py scholar  --style ink   --mood thrilled --out scholar.svg
   python3 src/draw.py sidekick --style color --lens --flip   --out sidekick.svg
   ```

   | Character | Moods | Extras |
   |---|---|---|
   | `scholar` | `happy`, `stern`, `thrilled` | `--flip` |
   | `sidekick` | `happy`, `worried` | `--lens`, `--flip` |

4. **For a new scene,** copy `examples/tent.py` and change it. Use `pen.backdrop()` for the stage, `pen.figure()` for the cast and `pen.shape(path, color)` for props. Take colors from `STYLES`.
5. **For a new character or a new kind of prop,** follow "Adding a character" in `design.md`, then do the review in `ORIGINALITY.md`. Reusing the existing cast and page needs no review.
6. **Check it.** Run `python3 src/check.py your-file.svg` and fix what it reports. Then render the SVG and look at it; the checker can't see overlaps, cropping or a weak joke.

## Animate it

For an animated story or explainer, follow [animations/README.md](animations/README.md). It covers how to write the story, how the player works, and mistakes to avoid. Two finished examples sit beside it.

## Keep it original

- Work from the brief and `design.md`. Don't use another artist's picture as a reference, and don't trace.
- If someone asks for this style mixed with a named artist, show or character, say that this project doesn't do that, and offer an original idea that does the same job.
- Never tell the user that a drawing is guaranteed unique or legally clear. Say what you compared it with and what still needs a person to look.

## Easy to get wrong

- Characters must face the page, because the light comes from it. Use `flip=True` for one standing to its right.
- Yellow is light, never decoration. The page is the only thing that glows.
- Words stay outside the drawing, as real text.
- Several SVGs on one web page each need their own `--uid`.
