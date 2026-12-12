"""面談記録アプリ 試作：共通の小道具。

データの形（すべて JSON）
- truth.json      : 台本からの正解 [{id, speaker("支援者"/"利用者"), text, start?, end?}]
- asr.json        : 文字起こし {model, language, words:[{start,end,text}], segments:[{start,end,text}]}
- diar.json       : 話者分離 {turns:[{start,end,speaker}]}
- utterances.json : 組み立てた発言 [{id, start, end, speaker, text}]
- summary.json    : 要約 {items:[{name, text, evidence:[発言id]}]}
"""
from __future__ import annotations
import json
import re
from pathlib import Path


def load(path: str | Path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def save(obj, path: str | Path) -> None:
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")


def mmss(sec: float) -> str:
    sec = max(0, int(sec))
    return f"{sec // 60:02d}:{sec % 60:02d}"


_PUNCT = re.compile(r"[\s、。，．,.!?！？「」『』（）()・…ー〜~\-]")


def norm_ja(text: str) -> str:
    """文字誤り率を測るための正規化：空白と句読点・記号を除き、全角英数を半角にそろえる。"""
    t = text.translate({c: c - 0xFEE0 for c in range(0xFF01, 0xFF5F)})
    return _PUNCT.sub("", t)


def levenshtein(a: str, b: str) -> int:
    if len(a) < len(b):
        a, b = b, a
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]


def overlap(a0: float, a1: float, b0: float, b1: float) -> float:
    return max(0.0, min(a1, b1) - max(a0, b0))
