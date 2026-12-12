"""精度の測定（ダミー台本の正解と比べる）。

- 文字誤り率（CER）: 句読点と空白を除いて、正解全体と文字起こし全体を比べる
- 話者の正解率: 正解の各発言の時間帯に、どの話者ラベルが付いたかを時間の長さで数える。
  話者ラベル（SPEAKER_00 など）と 支援者/利用者 の対応は、正解率が最も高くなる組み合わせを採る
  （要 start/end 付きの truth.json。Mac の make_audio_mac.py で作ったもの）

使い方: python -m irec.evaluate out/truth.json out/asr.json out/utterances.json out/eval.json
"""
from __future__ import annotations
import argparse
from itertools import permutations
from .common import load, save, norm_ja, levenshtein, overlap


def cer(truth: list[dict], asr_words: list[dict]) -> dict:
    ref = norm_ja("".join(u["text"] for u in truth))
    hyp = norm_ja("".join(w["text"] for w in asr_words))
    d = levenshtein(ref, hyp)
    return {"ref_chars": len(ref), "hyp_chars": len(hyp), "edits": d, "cer": round(d / max(1, len(ref)), 4)}


def speaker_accuracy(truth: list[dict], utts: list[dict]) -> dict:
    if not truth or "start" not in truth[0]:
        return {"note": "truth に時刻がないため測れない"}
    labels = sorted({u["speaker"] for u in utts})
    roles = sorted({t["speaker"] for t in truth})
    # 各(正解の役割, 推定ラベル)ごとの重なり時間
    m = {(r, l): 0.0 for r in roles for l in labels}
    total = 0.0
    for t in truth:
        total += t["end"] - t["start"]
        for u in utts:
            m[(t["speaker"], u["speaker"])] += overlap(t["start"], t["end"], u["start"], u["end"])
    best, best_map = -1.0, {}
    for perm in permutations(labels, min(len(labels), len(roles))):
        mp = dict(zip(perm, roles))
        score = sum(m[(mp[l], l)] for l in perm)
        if score > best:
            best, best_map = score, mp
    return {"mapping": best_map, "correct_seconds": round(best, 1), "speech_seconds": round(total, 1),
            "accuracy": round(best / max(1e-9, total), 4), "labels_found": len(labels)}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("truth")
    ap.add_argument("asr")
    ap.add_argument("utterances")
    ap.add_argument("out")
    a = ap.parse_args()
    truth, asr, utts = load(a.truth), load(a.asr), load(a.utterances)
    r = {"cer": cer(truth, asr["words"]), "speaker": speaker_accuracy(truth, utts),
         "timing": {k: asr.get(k) for k in ("model", "audio_seconds", "load_seconds", "transcribe_seconds")}}
    save(r, a.out)
    print(f"文字誤り率 {r['cer']['cer']:.1%} / 話者の正解率 {r['speaker'].get('accuracy', '測定不可')}")


if __name__ == "__main__":
    main()
