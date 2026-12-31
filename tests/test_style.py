import contextlib
import io
import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, "src"), os.path.join(ROOT, "tools")]
import build_art  # noqa: E402
import draw  # noqa: E402
from check import check, main as check_main  # noqa: E402

NS = 'xmlns="http://www.w3.org/2000/svg"'


def quiet(fn, *args):
    with contextlib.redirect_stdout(io.StringIO()) as out, contextlib.redirect_stderr(io.StringIO()):
        try:
            return fn(*args), out.getvalue()
        except SystemExit as e:
            return e.code, out.getvalue()


class Drawing(unittest.TestCase):
    def test_every_pose_passes_the_checker(self):
        for style in draw.STYLES:
            for name, face in draw.FACES.items():
                for mood in face["moods"]:
                    for flip in (False, True):
                        pen = draw.Pen(style)
                        svg = draw.document(pen.defs() + pen.figure(name, mood, flip=flip), draw.SIZE[name], "x")
                        with self.subTest(style=style, name=name, mood=mood, flip=flip):
                            self.assertEqual(check(svg), [])

    def test_bad_requests_are_refused(self):
        pen = draw.Pen("ink")
        for bad in (lambda: draw.Pen("oil"), lambda: pen.figure("dragon"), lambda: pen.figure("scholar", "worried"),
                    lambda: pen.figure("scholar", lens=True), lambda: pen.figure("sidekick", scale=0)):
            self.assertRaises(ValueError, bad)

    def test_command_line(self):
        code, out = quiet(draw.main, ["sidekick", "--lens", "--flip"])
        self.assertIsNone(code)
        self.assertEqual(check(out), [])
        self.assertEqual(quiet(draw.main, ["scholar", "--mood", "worried"])[0], 2)

    def test_committed_art_is_current(self):
        code, out = quiet(build_art.main, ["--check"])
        self.assertEqual(code, 0, out)


class Checker(unittest.TestCase):
    def assertFinds(self, body, message):
        problems = check(f"<svg {NS}>{body}</svg>")
        self.assertTrue(any(message in p for p in problems), problems)

    def test_finds_what_does_not_belong(self):
        for body, message in [
            ('<path fill="#123456"/>', "not in the palette"),
            ('<path style="fill:#123456"/>', "not in the palette"),
            ('<path fill="tomato"/>', "hex values"),
            ('<path stroke="#2B2A8C"/><path stroke="#170C45"/>', "one state"),
            ('<path stroke="#2B2A8C" fill="#EF3E56"/>', "this picture is ink"),
            ('<image href="data:image/png;base64,AA"/>', "embedded image"),
            ('<use href="other.svg#a"/>', "another file"),
            ('<path fill="url(https://example.com/a.svg#b)"/>', "another file"),
            ("<style>@import 'a.css';</style>", "another file"),
            ("<style>path{fill:red}</style>", "<style> block"),
            ("<text>hi</text>", "text"),
            ("<linearGradient/>", "linear gradient"),
            ('<radialGradient><stop stop-color="#EF3E56"/></radialGradient>', "radial gradient"),
        ]:
            with self.subTest(body=body):
                self.assertFinds(body, message)

    def test_accepts_prop_colors_no_character_wears(self):
        self.assertEqual(check(f'<svg {NS}><path stroke="#170C45" fill="#A678F2"/></svg>'), [])

    def test_accepts_red_pen_and_short_hex(self):
        self.assertEqual(check(f'<svg {NS}><path stroke="#170C45" fill="#fff"/><path stroke="#D9304A"/></svg>'), [])

    def test_unreadable_input(self):
        self.assertIn("not valid SVG", check("<svg")[0])
        self.assertIn("not an SVG", check("<html/>")[0])
        self.assertEqual(quiet(check_main, ["no-such-file.svg"])[0], 1)
        self.assertEqual(quiet(check_main, [])[0], 2)

    def test_a_bad_file_does_not_stop_the_rest(self):
        with tempfile.TemporaryDirectory() as d:
            good = os.path.join(d, "good.svg")
            with open(good, "w", encoding="utf-8") as f:
                f.write(f"<svg {NS}/>")
            code, out = quiet(check_main, ["missing.svg", good])
        self.assertEqual(code, 1)
        self.assertIn("ok", out)


if __name__ == "__main__":
    unittest.main()
