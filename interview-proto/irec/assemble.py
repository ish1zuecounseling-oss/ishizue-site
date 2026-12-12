"""文字起こしの単語に話者を割り当て、「時刻・話者・発言」の一覧を作る。

規則
- 各単語は、時間の重なりが最も大きい話者区間の話者にする。重なりがなければ、最も近い区間の話者にする
- 同じ話者の単語が続き、間が --gap 秒未満なら1つの発言にまとめる
- 発言には u001 から順に番号を振る（要約の根拠として参照する番号）

使い方: python -m irec.assemble out/asr.json out/diar.json out/utterances.json
"""
from __future__ import annotations
import argparse
from .common import load, save, overlap


def speaker_of(w0: float, w1: float, turns: list[dict]) -> str:
    best, best_ov = None, 0.0
    for t in turns:
        ov = overlap(w0, w1, t["start"], t["end"])
        if ov > best_ov:
            best, best_ov = t["speaker"], ov
    if best is not None:
        return best
    mid = (w0 + w1) / 2
    near = min(turns, key=lambda t: min(abs(mid - t["start"]), abs(mid - t["end"])))
    return near["speaker"]


def assemble(words: list[dict], turns: list[dict], gap: float = 1.0) -> list[dict]:
    if not words:
        return []
    if not turns:
        turns = [{"start": 0.0, "end": float("inf"), "speaker": "SPEAKER_00"}]
    utts: list[dict] = []
    for w in words:
        text = w["text"].strip()
        if not text:
            continue
        spk = speaker_of(w["start"], w["end"], turns)
        last = utts[-1] if utts else None
        if last and last["speaker"] == spk and w["start"] - last["end"] < gap:
            last["text"] += text
            last["end"] = w["end"]
        else:
            utts.append({"speaker": spk, "start": w["start"], "end": w["end"], "text": text})
    for i, u in enumerate(utts, 1):
        u["id"] = f"u{i:03d}"
    return [{"id": u["id"], "start": u["start"], "end": u["end"], "speaker": u["speaker"], "text": u["text"]}
            for u in utts]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("asr")
    ap.add_argument("diar")
    ap.add_argument("out")
    ap.add_argument("--gap", type=float, default=1.0)
    a = ap.parse_args()
    utts = assemble(load(a.asr)["words"], load(a.diar)["turns"], a.gap)
    save(utts, a.out)
    print(f"発言の組み立て: {len(utts)}発言")


if __name__ == "__main__":
    main()
