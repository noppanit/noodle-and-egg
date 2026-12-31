# Animated stories

Two finished animations in the Noodle and Egg style, and how to make another one.

| Folder | What it teaches | Scenes |
|---|---|---|
| [perfect-score/](perfect-score) | Representation collapse and SIGReg, from the [LeWorldModel paper](https://arxiv.org/abs/2603.19312) | 10 |
| [softmax/](softmax) | The softmax equation, with one worked example and sliders | 9 |

Run them from a web server, because the voices are loaded with `fetch`:

```sh
python3 -m http.server 8000 -d animations
# then open http://localhost:8000/softmax/
```

Play runs the whole story. Next, Back, the arrow keys or a tap on the picture step through it like slides.

## How to explain something hard

Both stories use the same shape. Write this before any code.

1. **Want.** The characters need something simple and physical.
2. **Obvious try.** They do what the audience would do.
3. **It breaks,** in a funny way. This is the hard part of the idea, now felt instead of stated.
4. **The fix** arrives as the answer to that failure.
5. **Name it last.** The technical term or the equation appears once people already understand it.

Noodle is a little too sure. Egg asks the plain question, or does exactly what the rule rewards. The audience learns because Noodle has to fix his explanation.

- Use one example all the way through. Softmax uses the scores 1, 0 and −3 in every step. They were picked so that dividing by the total fails (−50%, 0%, 150%) and so that the rounded numbers still add up on screen.
- Work the numbers out in code, then check that what is shown is consistent after rounding.
- Ink turns to color at the moment the idea is proven, once per story.
- Say what the idea can't do. `perfect-score` ends on the test the model loses.

## How it works

| File | Job | Edit by hand? |
|---|---|---|
| `story.js` | The story as data: scenes, lines, positions, timing | Yes, start here |
| `player.js` | Draws the stage, plays the story, handles sound | For a new prop or chart |
| `index.html` | Page, captions, controls, styles | Rarely |
| `sprites.js` | Character layers and props | No: [build_sprites.py](build_sprites.py) |
| `voice.js`, `voices.mp3` | Recorded lines and where each one starts | No: [build_voices.py](build_voices.py) |

**Two worlds.** The stage holds every actor twice, once in ink and once in color, at the same position. The color world lies on top, cut by a `clip-path`. Growing the circle turns ink into color. A torn edge, as in the last scene of `perfect-score`, makes a character change style as it walks across.

**State, not a timeline.** The stage is 1280 × 720 and characters are placed by their feet. A scene has a starting `set`, and each beat lists only what changes:

```js
{n:'Egg', t:'I could fake one shadow.',   // speaker and line; no n means the narrator
 d:{egg:{flip:1, m:'up'}},                // changes: x y s r o, flip, arm, m (face), txt, d (seconds), e (easing)
 fx:[['egg','hop']],                      // one-off moves: hop pop drop walk walk2 dance shake turn fade
 v:{spread:1}, vd:1600,                   // animated numbers, and how long they take in ms
 steps:[[700,{d:{…}}]],                   // more changes while the line is still up
 dur:4000}                                // shortest time on screen in ms; optional
```

CSS transitions do the movement. Going back, or jumping, adds up the changes to that point and applies the result with no motion, so every beat is also a complete still.

**Layers.** Each character is cut into body, head, face and arm (Egg also has a sack and a periscope), so heads bob, arms swing and faces swap without redrawing.

**Real diagrams.** The lamp's shadow, the bars, the curve and the sliders are calculated from the data, not drawn to look right.

**Sound.** One `<audio>` element plays the voices. Effects are generated with Web Audio in `ping()`. A line ends when both its picture and its voice have finished.

## Make a new one

1. Write the story in the shape above, as a list of lines. Aim for 8 to 10 scenes.
2. Copy the closer folder: `softmax` for numbers and equations, `perfect-score` for scenes and props.
3. Rewrite `story.js`. Then in `player.js`, change the actors between `/* back to front */` and `drawViz`. Their order is the stacking order.
4. Add props with `prop()` in `build_sprites.py`, list them for your story in `files()`, and run it. New characters and props go through [ORIGINALITY.md](../ORIGINALITY.md).
5. Step through every beat with `__show(i, false)` in the console, up to `__flat.length`, and look at each still. Then play it all with sound on.
6. Once the words are final, add your folder to `build_voices.py` and record it.
7. Run `python3 -m unittest discover tests`. Add your folder to `STORIES` in `tests/test_animations.py`.

## Mistakes already made

- **New actors flew in from the corner.** Anything that appears must be placed with transitions off first. See `fresh` in `paint()`.
- **The voices stopped after one line.** Changing an audio element's source cancels the earlier `play()` with an `AbortError`. That is normal. Only `NotAllowedError` means the browser is blocking sound.
- **Sound needs a tap.** Browsers block audio until the viewer taps or presses a key, so `unlock()` runs on the first one.
- **Voices misread symbols.** Σ, ÷, T and paper names need a spoken form; add them to `SAY`. If nobody can listen, run each clip through speech-to-text and compare it with the script.
- **Changing a line breaks the sound.** Clips are matched by position, so record again after any edit to the words.
- **Text touched other things** once the real fonts loaded. Check with the web fonts, not the fallback.
- **Small screens.** Text on the stage shrinks to about 30% on a phone, so keep it at 44 units or more. Dialogue stays under the picture as real text.

## Known limits

- The two `player.js` files began as one and each has its own props section. A third story would be a good time to split out the shared part.
- Two rules in `design.md` are broken on purpose. `perfect-score` mixes ink and color in its last scene, and both stories put readable words or numbers on a page.
- Checked in desktop Chromium, including at phone size, but not on a real phone.
- The figures in `perfect-score` (96%, 78%, 1 second, 47 seconds) came from an automated extract of the paper. Check them against the PDF before presenting.

The voices were made with [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0).
