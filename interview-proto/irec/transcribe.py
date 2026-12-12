"""文字起こし（faster-whisper）。手元の機械だけで動く。音声を外部に送らない。

使い方:
  python -m irec.transcribe out/dummy.wav out/asr.json --model kotoba-tech/kotoba-whisper-v2.0-faster
  python -m irec.transcribe out/dummy.wav out/asr_turbo.json --model large-v3-turbo

--model には、モデル名のほかに、事前にダウンロードしたフォルダの場所も指定できる
（一度取得すれば、以後は通信なしで動く）。
"""
from __future__ import annotations
import argparse
import time
from .common import save


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("out")
    ap.add_argument("--model", default="kotoba-tech/kotoba-whisper-v2.0-faster")
    ap.add_argument("--device", default="auto", help="cpu / cuda / auto")
    ap.add_argument("--compute-type", default="int8", help="CPU なら int8 が速い")
    ap.add_argument("--beam-size", type=int, default=5)
    a = ap.parse_args()

    from faster_whisper import WhisperModel  # 重いので使うときだけ読み込む

    t0 = time.time()
    model = WhisperModel(a.model, device=a.device, compute_type=a.compute_type)
    t1 = time.time()
    segments, info = model.transcribe(
        a.audio, language="ja", beam_size=a.beam_size, word_timestamps=True,
        vad_filter=True, condition_on_previous_text=False,
    )
    segs, words = [], []
    for s in segments:  # ジェネレーター。ここで実際に処理が進む
        segs.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text})
        for w in s.words or []:
            words.append({"start": round(w.start, 2), "end": round(w.end, 2), "text": w.word})
    t2 = time.time()
    save({"model": a.model, "language": "ja", "audio_seconds": round(info.duration, 1),
          "load_seconds": round(t1 - t0, 1), "transcribe_seconds": round(t2 - t1, 1),
          "segments": segs, "words": words}, a.out)
    print(f"文字起こし: 音声{info.duration / 60:.1f}分 → 処理{(t2 - t1) / 60:.1f}分（読み込み{t1 - t0:.0f}秒）")


if __name__ == "__main__":
    main()
