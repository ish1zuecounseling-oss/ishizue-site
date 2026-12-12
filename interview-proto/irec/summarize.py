"""テンプレート要約（根拠の発言番号付き）。

既定では、手元で動かすAI（Ollama、http://localhost:11434）だけを使い、外部に送らない。
外部のAIサービスにつなぐ処理は入れていない（使うかどうかは松本代表の判断待ち）。

使い方:
  python -m irec.summarize out/utterances.json out/summary.json --template 主訴,経過,所見,支援方針,次回予定 --model qwen2.5:14b
  python -m irec.summarize out/utterances.json out/prompt.txt --dry-run   # AIを呼ばず、渡す文面だけ書き出す
"""
from __future__ import annotations
import argparse
import json
import time
import urllib.request
from pathlib import Path
from .common import load, save, mmss

RULES = """あなたは面談記録の下書きを作る補助役です。以下の規則を必ず守ってください。
- 会話に書かれていることだけを使う。会話にないことを推測で補わない。
- 診断名や評価の言葉を新しく作らない。
- 各項目には、根拠にした発言の番号（例: u012）を evidence に1つ以上入れる。根拠がない場合は text を「（会話中に該当なし）」とし、evidence を空にする。
- 出力は次の形の JSON だけにする: {"items":[{"name":"項目名","text":"要約","evidence":["u001"]}]}
- items はテンプレートの項目と同じ順番・同じ名前にする。"""


def build_prompt(utts: list[dict], template: list[str], names: dict[str, str]) -> str:
    conv = "\n".join(f"[{u['id']} {mmss(u['start'])} {names.get(u['speaker'], u['speaker'])}] {u['text']}" for u in utts)
    return f"{RULES}\n\nテンプレートの項目: {'、'.join(template)}\n\n会話:\n{conv}\n"


def call_ollama(prompt: str, model: str, host: str) -> str:
    body = json.dumps({"model": model, "stream": False, "format": "json",
                       "options": {"temperature": 0.2},
                       "messages": [{"role": "user", "content": prompt}]}).encode()
    req = urllib.request.Request(f"{host}/api/chat", data=body, headers={"Content-Type": "application/json"})
    if not host.startswith(("http://localhost", "http://127.0.0.1")):
        raise SystemExit("手元のAI以外（localhost 以外）には送らない設定です。")
    with urllib.request.urlopen(req, timeout=1800) as r:
        return json.loads(r.read())["message"]["content"]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("utterances")
    ap.add_argument("out")
    ap.add_argument("--template", default="主訴,経過,所見,支援方針,次回予定")
    ap.add_argument("--names", default="", help="話者名の対応。例: SPEAKER_00=支援者,SPEAKER_01=利用者")
    ap.add_argument("--model", default="qwen2.5:14b")
    ap.add_argument("--host", default="http://localhost:11434")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    utts = load(a.utterances)
    template = [s.strip() for s in a.template.split(",") if s.strip()]
    names = dict(p.split("=", 1) for p in a.names.split(",") if "=" in p)
    prompt = build_prompt(utts, template, names)
    if a.dry_run:
        Path(a.out).write_text(prompt, encoding="utf-8")
        print(f"文面のみ書き出し: {len(prompt)}文字")
        return
    t0 = time.time()
    raw = call_ollama(prompt, a.model, a.host)
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        data = {"items": [], "error": "AIの出力がJSONではありませんでした", "raw": raw}
    data.update({"model": a.model, "seconds": round(time.time() - t0, 1), "status": "下書き"})
    save(data, a.out)
    print(f"要約（下書き）: {len(data.get('items', []))}項目、{time.time() - t0:.0f}秒")


if __name__ == "__main__":
    main()
