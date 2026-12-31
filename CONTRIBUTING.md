# Contributing

Thank you for helping. Good first contributions are a new scene, a new mood for the cast, or a prop.

## Ground rules

- **Only send work you may share.** It will be under the [MIT license](LICENSE).
- **Keep it original.** No tracing, no "in the style of" prompts, no other people's characters. New characters and props go through the review in [ORIGINALITY.md](ORIGINALITY.md). Say in the pull request how it went, including any step you skipped.
- **Say how it was made.** AI help is fine; name the tool in the pull request.
- **Be kind.** Criticize the drawing, not the person.

## Making a change

1. Read [design.md](design.md), sections 1 to 5.
2. Make the change. For a scene, copy [examples/tent.py](examples/tent.py) and add it to `files()` in `tools/build_art.py`.
3. Rebuild the art and run the checks:

   ```sh
   python3 tools/build_art.py
   python3 animations/build_sprites.py
   python3 -m unittest discover tests
   ```

4. Look at the result at full size and at about 300 px wide.
5. Open a pull request with a before and after picture.

The code uses only the Python standard library, version 3.9 or later. Please keep it that way. The two exceptions are `tools/render.mjs` and `animations/build_voices.py`, which nobody needs unless they remake screenshots or voices.

## Screenshots

The PNG files come from `tools/render.mjs`, which needs Playwright. Its first lines say how to run it. Rerun it when a scene or slide changes.
