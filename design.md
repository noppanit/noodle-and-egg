# Noodle and Egg: design guide

Noodle and Egg is a cartoon style for explaining how an idea becomes a finished piece of work. It was made for an animated talk, "How a research paper works".

This file is written for a person or an AI agent who has not seen the original work. Follow it to add slides, scenes or characters that look like they belong.

**Start here:** look at `examples/scene-ink.png` and `examples/scene-color.png`, read sections 1 to 4, then reuse `src/draw.py`. Don't redraw the characters from the description.

## 1. The idea

The same world exists in two states.

| State | Meaning | Look |
|---|---|---|
| **Ink** | A rough, unproven idea | Wobbly blue ink on cream, pale washes |
| **Color** | A proven, finished idea | Clean outlines, full color, light and shadow |

Three rules hold everywhere:

1. **Style carries meaning.** Use ink for questions, drafts and experiments. Use color for reviewed or finished work. Never pick a style for variety.
2. **The paper is the light.** In color scenes, the main light comes from the paper. Nothing else glows.
3. **Curious first.** Each scene should make the viewer want to know what happens next. Jokes come from the characters, not from the text.

One picture holds one state. The exception is a reviewer's red pen, which is ink drawn over a color scene.

## 2. Color

### Color style

| Token | Hex | Use |
|---|---|---|
| `purple` | `#3B2391` | Main background |
| `purple-light` | `#4A2FAB` | Curved back wall, lit panels |
| `green-ground` | `#1D6B4F` | Ground |
| `red` | `#EF3E56` | Scholar's coat, sidekick's hat |
| `red-light` | `#FF6678` | Scholar's sleeve |
| `blue` | `#3F86FF` | Sidekick's sweater |
| `blue-light` | `#6BA3FF` | Sidekick's sleeve |
| `blue-deep` | `#1F3FA8` | Scholar's hair and legs |
| `green` | `#3CCB8A` | Scarf, socks, lunch sack, folded page corner |
| `lilac` | `#A678F2` | Small props, such as the reviewer's stamp |
| `glow` | `#FFD87A` | Light, rim light, doorway |
| `glow-deep` | `#F39A4A` | Stairs and stars inside the light |
| `outline` | `#170C45` | All outlines and pupils |
| `cream-text` | `#FFF1CF` | Text on purple |
| `skin-scholar` | `#FFE3CF` | Scholar's face and hand |
| `skin-sidekick` | `#B9754F` | Sidekick's face and hand |
| `cream` | `#FFF8E8` | Periscope and the rolled page in the lunch sack |
| `page` | `#FFFDF5` | The page, in both styles |
| `halo` | `#FFE08A` | Radial glow behind the page, fading to nothing |
| `shadow` | `#2A1020` | Drop shadow, at 38% opacity |

### Ink style

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FBFAF5` | Background and unfilled shapes |
| `ink` | `#2B2A8C` | Lines, hair, shoes and text |
| `wash-red` | `#FF9A9A` | Scholar's coat |
| `wash-blue` | `#A5C8FA` | Sidekick's sweater |
| `wash-green` | `#8FD6A8` | Scarf, socks, hat, lunch sack |
| `wash-lilac` | `#C9B2F5` | Pencils, question mark |
| `wash-skin` | `#EBC7A6` | Sidekick's face and hand |
| `light-lilac` | `#D9C8FB` | Light on the floor, at 50% opacity |

### Red pen

`#D9304A`, only for stamps, corrections and scribbles.

### Color rules

- Red, purple, blue and green are the palette. Yellow means light and is never a decoration.
- Purple covers most of a color slide. Red, blue and green stay on characters and small props.
- Text pairs and their contrast: ink on paper 11.1:1, cream on purple 10.2:1, outline on red 4.7:1, on blue 5.2:1, on green 8.6:1.
- Red pen on a pale page is 4.3:1, so use it for large lettering only (44 px or more).
- Never signal something by color alone. Add a word, as with "Revise!".

## 3. Type

| Role | Font | Size on a 1920×1080 slide |
|---|---|---|
| Cover title | Bricolage Grotesque 700 | 112 px, line height 1.05, letter spacing −3 px |
| Slide title | Bricolage Grotesque 700 | 84 px, line height 1.1, letter spacing −1 px |
| Panel heading | Bricolage Grotesque 700 | 52 px |
| Subtitle | Figtree 400 | 44 px |
| Body | Figtree 400 | 32 px, never below 24 px |
| Stamps and scribbles | Caveat Brush | 64 to 128 px, a few words at most |

All three are on Google Fonts. Use sentence case, left-aligned. Keep words as real text, never as part of a drawing.

## 4. The cast

Two characters, always recognizable. The exact shapes are in `src/draw.py`.

### The scholar: tall, thin, over-prepared

Keep all of these:

- A noodle neck wrapped in three scarf coils, with the scarf tail flying behind
- Mismatched round eyes: the near one is large (radius 26), the far one small (radius 14)
- A long, soft nose and a single tooth
- Towering cloud hair with two pencils stuck through it
- A noodle arm with no elbow, a short coat, thin legs, two-stripe socks and long shoes

Moods: `happy`, `stern`, `thrilled`. The scholar makes, presents and sometimes judges.

### The sidekick: round, small, nosy

Keep all of these:

- An egg body with no neck; the face sits on the upper half
- One fang and wide eyes
- A cap with a periscope eye on top
- A sweater over the lower half, tiny legs and big shoes
- A green lunch sack on its back that is alive: a jagged top, two eyes and a zigzag mouth, with a rolled page sticking out
- Usually a magnifying glass over the far eye

Moods: `happy`, `worried`. The sidekick asks, looks closely and worries.

### Proportions

Coordinates start at the feet and go up. The scholar is about 484 units tall and the sidekick about 364, a ratio of 4 to 3. Draw both at the same scale in a scene.

### Adding a character

1. Start from one silhouette that reads as a solid black shape at 80 px.
2. Give it exactly one impossible body feature and one object that behaves as if alive.
3. Use mismatched or exaggerated eyes and at most one tooth.
4. Build it as a list of `(path, role)` shapes, and give every role a color in both styles.
5. Keep it original. Don't borrow features from existing cartoon characters. Work through [ORIGINALITY.md](ORIGINALITY.md) before you call it finished.

Avoid stick figures, realistic anatomy, and jokes about body type, race, gender or disability. Skin tones differ across the cast; keep it that way.

## 5. Drawing rules

### Ink

- Main line 3.5 px, plus a second 1.6 px line shifted by (2, −2) and turned 0.6°, as if traced twice
- Roughen with turbulence: base frequency 0.03, 3 octaves, displacement 9
- Color wash shifted by (6, 5) at 85% opacity, so it misses the lines slightly
- Diagonal hatching on the shaded side only, inside the clothes, never on bare paper
- No shadows, gradients or glow

### Color

- Even 4 px outline in `outline`, with round joins
- Flat fills. No texture and no gradient inside a shape
- Rim light: a thin `glow` edge, about 6 px, on the side facing the paper
- A soft drop shadow (5, 7, blur 3, 38%), so shapes feel like layered paper
- One radial glow behind the paper

Characters face the light. If you mirror one, the paper must be on its new facing side.

### The page

The page is the main prop. It is pale, has a folded green corner, and shows text as 4 to 6 thick rounded lines. It can be a door, a wall, a lamp or a flag. Never fill it with readable text.

## 6. Layout

- Slides are 1920×1080. Keep content 128 px from the edges; the cover title may start at 90 px.
- Title top left. The action sits in the middle and right.
- The ground line sits at about 83 to 87% of the height.
- One idea and one joke per slide.
- Leave the space around the title empty. Hair and periscopes are tall, so check that they don't touch text.

### Slide patterns

| Pattern | File | Use it for |
|---|---|---|
| Sketch cover | `slides/cover.html` | Opening on the rough idea |
| Color cover | `slides/color.html` | The same scene, finished |
| Four panels | `slides/journey.html` | A process that moves from ink to color |
| Big scene | `slides/review.html` | One dramatic moment |
| Reference | `slides/guide.html` | Colors and cast; skip it in a show |

## 7. Motion

| Moment | Motion | Time |
|---|---|---|
| Ink becomes color | A circle opens from the center to reveal the finished scene | 1100 ms |
| New panel | Rises 70 px with a small overshoot, one per click | 450 ms |
| Stamp | Drops, holds on the page, returns | 900 ms, after 300 ms |
| Stamp mark | Appears as the stamp lands | 150 ms, at 750 ms |
| Red pen marks | Fade in after the stamp | 300 ms, at 1100 ms |
| Stars, question mark | Slow float of 9 to 12 px | About 2.5 s, looping |

- Motion must mean something: arriving, landing or becoming finished.
- Save the ink-to-color reveal for the big moments, two or three in a show.
- Still frames must look complete, because exports and reduced-motion viewers see only those.
- Never flash more than three times a second.

## 8. Words

- Short, dry and friendly. "Try it, break it, try it again."
- Titles are plain phrases, without exclamation marks. The stamp may shout.
- Explain any research term the first time it appears.
- Don't invent statistics, quotes or paper names.

## 9. Working with the files

```sh
python3 src/draw.py scholar  --style ink   --out scholar.svg
python3 src/draw.py sidekick --style color --mood worried --flip --out sidekick.svg
python3 src/draw.py scene    --style color --out scene.svg
python3 src/check.py scene.svg
```

- `src/draw.py` needs Python 3 and nothing else. To compose a new scene, copy `examples/tent.py`: it calls `backdrop()` for the stage and `figure()` for the cast. `shape()` draws a new prop in either style.
- `src/check.py` reports colors outside the palette, mixed states, embedded images and words drawn as art.
- `tools/build_art.py` rebuilds every committed SVG. Run it after changing `src/draw.py`.
- Give each SVG its own `--uid` when several share a page. Otherwise their filters and clips collide.
- `slides/` holds the source of the sample deck: one `<section>` per slide, with shared styles in `deck.css` and order and fonts in `deck.json`. It was made for Claude's slide editor. `fragment` and `data-transition` follow reveal.js naming, but the files need a page around them to run elsewhere.

## 10. Check before you finish

- [ ] Does each scene use the right state, ink or color?
- [ ] Is the paper the only light, and does the rim light face it?
- [ ] Does every character keep all its listed features?
- [ ] Are red, purple, blue and green dominant, with yellow only as light?
- [ ] Is all text real, at least 24 px, and clear of the drawings?
- [ ] Does each slide still make sense as a still image?
- [ ] Does `src/check.py` pass, and has anything new been through ORIGINALITY.md?

## 11. What exists so far

The five sample slides set the style, and `examples/tent.py` shows it carrying a new scene. The full 5 to 10 minute talk has not been written. The motion has been checked in still frames only, so play it through before relying on the timings.
