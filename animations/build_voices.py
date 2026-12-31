#!/usr/bin/env python3
"""Record every line of a story and write its voices.mp3 and voice.js.

    pip install sherpa-onnx==1.13.8 soundfile numpy     # 2.x needs a separate lexicon file
    curl -LO https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-int8-en-v0_19.tar.bz2
    tar xjf kokoro-int8-en-v0_19.tar.bz2
    python3 animations/build_voices.py softmax --model kokoro-int8-en-v0_19

Also needs ffmpeg and node. Only this script has dependencies; nothing else in the project does.
The voices are Kokoro 82M, Apache 2.0. Run it again whenever a line in story.js changes:
player.js finds a clip by its position in the story.
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
CAST = {  # Kokoro voice id, speed, pitch
    "Narrator": (1, 1.0, 1.0),
    "Noodle": (9, 1.05, 1.0),
    "Egg": (4, 0.92, 1.22),
}
SAY = [  # written form, spoken form: the voice misreads symbols, names and single letters
    ("LeWorldModel", "Luh World Model"), ("SIGReg", "Sig Reg"),
    ("Σ with a j", "sigma with a jay"), ("The i means", "The eye means"),
    ("1 ÷ 2.72 ÷ 2.72 ÷ 2.72", "one, divided by 2.72, three times"),
    ("1 + 0 − 3", "one, plus zero, minus three"), ("minus 2.", "minus two."),
    ("or T. Divide every score by T", "or tee. Divide every score by tee"),
    ("e to the x", "E to the X"), ("The e is", "The E is"), ("The e machine", "The E machine"),
    ("And another. Every page says “stuff”.", "And another! Every page says: stuff. Stuff! Stuff."),
    ("…No.", "Um. No."), ("sack…", "sack."), ("1,024", "one thousand and twenty four"),
    ("1,000", "one thousand"), ("’", "'"), ("“", ""), ("”", ""),
]
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB"


def script(story):
    """[[speaker, line], ...] in the order player.js counts them."""
    js = ("global.window={};require(process.argv[1]);console.log(JSON.stringify("
          "window.STORY.flatMap(s=>s.beats.map(b=>[b.n||'Narrator',b.t]))))")
    return json.loads(subprocess.check_output(["node", "-e", js, str(HERE / story / "story.js")]))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("story", choices=["perfect-score", "softmax"])
    ap.add_argument("--model", required=True, type=Path, help="the unpacked Kokoro folder")
    args = ap.parse_args()
    import sherpa_onnx as so
    import soundfile as sf
    m = args.model
    kokoro = so.OfflineTtsKokoroModelConfig(model=str(m / "model.int8.onnx"), voices=str(m / "voices.bin"),
                                            tokens=str(m / "tokens.txt"), data_dir=str(m / "espeak-ng-data"))
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=kokoro, num_threads=2)))
    seconds, starts, pack = [], [0], b""
    with tempfile.TemporaryDirectory() as tmp:
        wav, mp3 = f"{tmp}/line.wav", f"{tmp}/line.mp3"
        for who, line in script(args.story):
            for written, spoken in SAY:
                line = line.replace(written, spoken)
            voice, speed, pitch = CAST[who]
            audio = tts.generate(line, sid=voice, speed=speed)
            if not len(audio.samples):
                raise SystemExit(f"no audio for: {line}")
            sf.write(wav, audio.samples, audio.sample_rate)
            rate = audio.sample_rate
            chain = [f"asetrate={int(rate * pitch)},aresample={rate}"] if pitch != 1 else []
            chain += [TRIM, "areverse", TRIM, "areverse", "loudnorm=I=-17:TP=-1.5:LRA=9", "aresample=24000", "apad=pad_dur=0.08"]
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", ",".join(chain), "-ac", "1", "-b:a", "64k", mp3], check=True)
            seconds.append(round(float(subprocess.check_output(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3])), 2))
            pack += Path(mp3).read_bytes()
            starts.append(len(pack))
    out = HERE / args.story
    (out / "voices.mp3").write_bytes(pack)
    (out / "voice.js").write_text(
        "/* voices.mp3 holds every line end to end, in story order.\n"
        "   VOICE: seconds per line. VOICE_AT: byte where each line starts (last entry = file size). */\n"
        f"window.VOICE={json.dumps(seconds)};\nwindow.VOICE_AT={json.dumps(starts)};\n", encoding="utf-8")
    print(f"{args.story}: {len(seconds)} lines, {sum(seconds):.0f} seconds")


if __name__ == "__main__":
    main()
