# For agents

- **To draw something,** follow [SKILL.md](SKILL.md).
- **To animate a story or explain an idea,** follow [animations/README.md](animations/README.md).
- **To change this repository,** follow [CONTRIBUTING.md](CONTRIBUTING.md).

Never edit the SVG files in `examples/` or `docs/` by hand. Change the code and run `python3 tools/build_art.py`.

The slides hold their own copies of the characters. After changing a shape in `src/draw.py`, change it in `slides/*.html` too, and run `python3 animations/build_sprites.py`.
