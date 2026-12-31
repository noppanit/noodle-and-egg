import json
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT / "src"), str(ROOT / "animations")]
import build_sprites  # noqa: E402
from check import check  # noqa: E402

STORIES = ("perfect-score", "softmax")


class Animations(unittest.TestCase):
    def test_committed_sprites_are_current(self):
        self.assertEqual(build_sprites.main(["--check"]), 0)

    def test_every_sprite_passes_the_checker(self):
        for name, sprite in build_sprites.out.items():
            for style in ("ink", "color"):
                for svg in sprite[style]:
                    self.assertEqual(check(svg), [], f"{name}, {style}")

    def test_every_line_has_a_voice(self):
        for story in STORIES:
            folder = ROOT / "animations" / story
            js = (folder / "voice.js").read_text(encoding="utf-8")
            seconds, starts = (json.loads(x) for x in re.findall(r"window\.VOICE(?:_AT)?=(\[.*?\]);", js))
            beats = len(re.findall(r"\bt:(?='|\")", (folder / "story.js").read_text(encoding="utf-8")))
            self.assertEqual(len(seconds), beats, story)
            self.assertEqual(len(starts), beats + 1, story)
            self.assertEqual(starts, sorted(starts), story)
            self.assertEqual(starts[-1], (folder / "voices.mp3").stat().st_size, story)


if __name__ == "__main__":
    unittest.main()
