"""話者分離（pyannote）。手元の機械だけで動く。音声を外部に送らない。

事前準備（一度だけ）:
  1. Hugging Face で pyannote/speaker-diarization-community-1 の利用条件に同意し、アクセストークンを作る
  2. モデルを手元に取得する（例: git lfs で clone）。以後はそのフォルダを --model に指定すれば通信なしで動く
     ※ ライセンスは CC-BY-4.0。アプリ内に出典の表示が必要

使い方:
  python -m irec.diarize out/dummy.wav out/diar.json --model ./models/speaker-diarization-community-1 --speakers 2
  （トークンは環境変数 HF_TOKEN から読む。画面やファイルに書き出さない）
"""
from __future__ import annotations
import argparse
import os
import time
from .common import save


def turns_from(output) -> list[dict]:
    # pyannote.audio 4.x は出力に speaker_diarization を持つ。3.x は Annotation をそのまま返す
    ann = getattr(output, "speaker_diarization", output)
    return [{"start": round(t.start, 2), "end": round(t.end, 2), "speaker": str(spk)}
            for t, _, spk in ann.itertracks(yield_label=True)]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("out")
    ap.add_argument("--model", default="pyannote/speaker-diarization-community-1")
    ap.add_argument("--speakers", type=int, default=2, help="話者数が分かっていれば指定（0 で自動）")
    ap.add_argument("--device", default="cpu", help="cpu / mps / cuda")
    a = ap.parse_args()

    import torch
    from pyannote.audio import Pipeline

    t0 = time.time()
    token = os.environ.get("HF_TOKEN")
    try:
        pipe = Pipeline.from_pretrained(a.model, token=token)
    except TypeError:  # 3.x は use_auth_token
        pipe = Pipeline.from_pretrained(a.model, use_auth_token=token)
    pipe.to(torch.device(a.device))
    kw = {"num_speakers": a.speakers} if a.speakers else {}
    out = pipe(a.audio, **kw)
    turns = turns_from(out)
    save({"model": a.model, "seconds": round(time.time() - t0, 1), "turns": turns}, a.out)
    print(f"話者分離: {len(turns)}区間、{len({t['speaker'] for t in turns})}人、{time.time() - t0:.0f}秒")


if __name__ == "__main__":
    main()
