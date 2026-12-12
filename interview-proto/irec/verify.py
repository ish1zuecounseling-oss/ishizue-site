"""要約の根拠を照合する（検証タブの土台）。

アプリが機械的に見つけられるもの
- 根拠なし      : evidence が空なのに、本文に要約が書かれている
- 存在しない番号: evidence に、会話にない番号が入っている
- テンプレート外: テンプレートにない項目名 / テンプレートの項目が欠けている
見つけられないもの: 根拠の発言が要約の内容を本当に支えているか（人が読んで判断する）

使い方: python -m irec.verify out/summary.json out/utterances.json out/verify.json --template 主訴,経過,所見,支援方針,次回予定
"""
from __future__ import annotations
import argparse
from .common import load, save

EMPTY = "（会話中に該当なし）"


def verify(summary: dict, utts: list[dict], template: list[str]) -> dict:
    ids = {u["id"]: u for u in utts}
    items, got = [], []
    for it in summary.get("items", []):
        name, text, ev = it.get("name", ""), (it.get("text") or "").strip(), list(it.get("evidence") or [])
        got.append(name)
        flags = []
        bad = [e for e in ev if e not in ids]
        good = [e for e in ev if e in ids]
        if bad:
            flags.append("存在しない番号: " + ",".join(bad))
        if not good and text and text != EMPTY:
            flags.append("根拠なし")
        if template and name not in template:
            flags.append("テンプレート外の項目")
        items.append({"name": name, "text": text, "evidence": [ids[e] for e in good], "flags": flags})
    missing = [n for n in template if n not in got]
    return {"items": items, "missing_items": missing,
            "flag_count": sum(len(i["flags"]) for i in items) + len(missing)}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("summary")
    ap.add_argument("utterances")
    ap.add_argument("out")
    ap.add_argument("--template", default="主訴,経過,所見,支援方針,次回予定")
    a = ap.parse_args()
    tpl = [s.strip() for s in a.template.split(",") if s.strip()]
    r = verify(load(a.summary), load(a.utterances), tpl)
    save(r, a.out)
    print(f"根拠の照合: 印 {r['flag_count']}件")


if __name__ == "__main__":
    main()
