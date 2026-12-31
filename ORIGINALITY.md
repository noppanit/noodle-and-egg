# Keeping it original

Noodle and Egg exists so that a person or an AI agent can draw cartoons without borrowing someone else's. This page is the routine for that.

No checklist can prove that nothing similar exists anywhere, and this is not legal advice. What it can do is keep other people's work out of the process, catch close matches before they ship, and leave a record.

## What makes this style itself

Thick outlines, flat color, round eyes and big noses are common cartoon language. Nobody owns them, and they are not what sets this project apart. The combination is:

- **Two states with a meaning.** Ink is an unproven idea; color is a proven one.
- **The page is the light.** It is the main prop and the only thing that glows, and every rim light points at it.
- **One impossible body and one living object.** The scholar has a noodle neck and pencils stuck through towering hair. The sidekick has a periscope eye and a lunch sack that is alive.

Change one and you still have the style. Drop all three and you have a generic cartoon.

## Before drawing

- Start from the brief and [design.md](design.md), not from a picture.
- Don't name an artist, studio, show or character in a prompt, even as "a bit like".
- Don't trace, and don't load someone else's art as a reference image.
- Write the character down first: one silhouette, one impossible feature, one living object.

## Review for a new character or prop

Reusing the existing cast doesn't need this.

1. **Silhouette.** Fill it in black at 80 px. If it reads as a character you already know, change the shape, not the color.
2. **Closest three.** Name the three existing characters it most resembles. An agent should do this from what it knows, then a person should do it again.
3. **Compare.** For each one, compare silhouette, head feature, colors, outfit and signature prop. If two or more match, redesign the ones that do. Recoloring alone is not a redesign.
4. **Image search.** A person runs the finished picture through a reverse image search or two, and looks at the results.
5. **Run the checker.** `python3 src/check.py file.svg` rejects embedded images and links to other files, so every mark is a path you can read.
6. **Log it** in the table below.

If you find a match you didn't intend, treat it as a bug. Open an issue with a link to the other work.

## Log

"Not done" is an honest answer. Don't fill in a step that nobody did.

| Date | What | How it was made | Closest three | Image search |
|---|---|---|---|---|
| 2026-12 | The scholar | With Claude, as paths in `src/draw.py` | By an agent only. Marge Simpson: tall blue hair. Olive Oyl and Beaker: tall, thin build | Not done |
| 2026-12 | The sidekick | With Claude, as paths in `src/draw.py`. A review led to the lunch sack, which replaced a purple backpack | By an agent only. Backpack from Dora the Explorer: a bag with a face. An Among Us crewmate: round body, short legs. A Minion: blue clothes, and a round body, though the periscope and sack change the outline | Not done |
| 2026-12 | The tent scene | With Claude, from the existing cast and page; no new characters | Not needed | Not needed |
