"""【Mac 専用】ダミー台本から、2人の声の会話音声と、発言ごとの正解時刻を作る。

macOS の読み上げ（say コマンド）を使うので、ネットにつながず、外部に何も送らない。
必要なもの: macOS、日本語の声2つ（例: Kyoko と Otoya。「システム設定 > アクセシビリティ >
読み上げコンテンツ > システムの声」で追加）、ffmpeg（brew install ffmpeg）。

使い方:
  python -m irec.make_audio_mac out/truth.json out/dummy.wav --voice-s Otoya --voice-u Kyoko
  → out/dummy.wav（16kHz・モノラル）と、truth.json に start/end を書き足したもの

注意: 機械の読み上げは、実際の会話より聞き取りやすい。精度の目安にとどめ、
人が台本を読み上げた録音（ボイスメモ）でも試すこと。
"""
from __future__ import annotations
import argparse
import subprocess
import tempfile
import wave
from pathlib import Path
from .common import load, save

SR = 16000


def wav_seconds(p: Path) -> float:
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("truth")
    ap.add_argument("out_wav")
    ap.add_argument("--voice-s", default="Otoya", help="支援者の声")
    ap.add_argument("--voice-u", default="Kyoko", help="利用者の声")
    ap.add_argument("--gap", type=float, default=0.6, help="発言の間の無音（秒）")
    ap.add_argument("--rate", type=int, default=0, help="読み上げ速度（say -r）。0 は既定")
    a = ap.parse_args()

    truth = load(a.truth)
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        silence = td / "sil.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono",
                        "-t", str(a.gap), str(silence)], check=True)
        parts, t = [], 0.0
        for i, u in enumerate(truth):
            voice = a.voice_s if u["speaker"] == "支援者" else a.voice_u
            aiff, wav = td / f"{i:03d}.aiff", td / f"{i:03d}.wav"
            cmd = ["say", "-v", voice, "-o", str(aiff)]
            if a.rate:
                cmd += ["-r", str(a.rate)]
            subprocess.run(cmd + [u["text"]], check=True)
            subprocess.run(["ffmpeg", "-v", "error", "-i", str(aiff), "-ar", str(SR), "-ac", "1", str(wav)], check=True)
            d = wav_seconds(wav)
            u["start"], u["end"] = round(t, 2), round(t + d, 2)
            t += d + a.gap
            parts += [wav, silence]
        lst = td / "list.txt"
        lst.write_text("".join(f"file '{p}'\n" for p in parts), encoding="utf-8")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
                        "-c", "copy", a.out_wav], check=True)
    save(truth, a.truth)
    print(f"作成: {a.out_wav}（約{t / 60:.1f}分、{len(truth)}発言）")


if __name__ == "__main__":
    main()
