"""ダミー台本（話者|発言）を正解データ truth.json にする。

使い方: python -m irec.script_to_truth data/dummy_script_10min.txt out/truth.json
"""
from __future__ import annotations
import sys
from pathlib import Path
from .common import save

SPK = {"S": "支援者", "U": "利用者"}


def parse(path: str | Path) -> list[dict]:
    out = []
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        tag, _, text = line.partition("|")
        if tag not in SPK or not text:
            raise ValueError(f"台本の書式が違います: {line[:40]}")
        out.append({"id": f"t{len(out) + 1:03d}", "speaker": SPK[tag], "text": text})
    return out


if __name__ == "__main__":
    save(parse(sys.argv[1]), sys.argv[2])
