"""モデルを使わない部分の試験（合成データ）。python -m pytest -q tests/ または python tests/test_offline.py"""
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from irec.script_to_truth import parse
from irec.assemble import assemble
from irec.evaluate import cer, speaker_accuracy
from irec.verify import verify
from irec.summarize import build_prompt
from irec.common import norm_ja, levenshtein

ROOT = Path(__file__).resolve().parents[1]
TRUTH = parse(ROOT / "data/dummy_script_10min.txt")


def timed_truth(cps=5.5, gap=0.6):
    """台本に仮の時刻を付ける（1秒あたり cps 文字で話すと仮定）"""
    t, out = 0.0, []
    for u in TRUTH:
        d = max(0.6, len(u["text"]) / cps)
        out.append({**u, "start": round(t, 2), "end": round(t + d, 2)})
        t += d + gap
    return out


def fake_asr(truth, err_rate=0.0, seed=0):
    """1文字ずつの「単語」を作る。err_rate の割合で文字を置き換える"""
    rnd = random.Random(seed)
    words = []
    for u in truth:
        chars = list(u["text"])
        step = (u["end"] - u["start"]) / len(chars)
        for i, c in enumerate(chars):
            if c.strip() and rnd.random() < err_rate:
                c = "■"
            words.append({"start": round(u["start"] + i * step, 3), "end": round(u["start"] + (i + 1) * step, 3), "text": c})
    return words


def fake_diar(truth, jitter=0.0, swap_ids=()):
    lab = {"支援者": "SPEAKER_01", "利用者": "SPEAKER_00"}
    other = {"SPEAKER_00": "SPEAKER_01", "SPEAKER_01": "SPEAKER_00"}
    turns = []
    for u in truth:
        s = lab[u["speaker"]]
        if u["id"] in swap_ids:
            s = other[s]
        turns.append({"start": u["start"] + jitter, "end": u["end"] + jitter, "speaker": s})
    return turns


def test_parse():
    assert len(TRUTH) == 71 and TRUTH[0]["speaker"] == "支援者" and TRUTH[1]["speaker"] == "利用者"


def test_norm_and_lev():
    assert norm_ja("１，０００円。") == "1000円"
    assert levenshtein("あいう", "あいえ") == 1


def test_perfect_pipeline():
    tr = timed_truth()
    utts = assemble(fake_asr(tr), fake_diar(tr))
    runs = 1 + sum(1 for a, b in zip(tr, tr[1:]) if a['speaker'] != b['speaker'])
    assert len(utts) == runs  # 同じ話者が続く発言は1つにまとまる
    assert cer(tr, fake_asr(tr))["cer"] == 0
    sa = speaker_accuracy(tr, utts)
    assert sa["accuracy"] > 0.999 and sa["mapping"] == {"SPEAKER_01": "支援者", "SPEAKER_00": "利用者"}


def test_errors_are_measured():
    tr = timed_truth()
    words = fake_asr(tr, err_rate=0.05, seed=1)
    c = cer(tr, words)["cer"]
    assert 0.03 < c < 0.07, c
    # 話者の取り違え（2発言）と、区間の0.3秒ずれ
    utts = assemble(words, fake_diar(tr, jitter=0.3, swap_ids=("t004", "t051")))
    sa = speaker_accuracy(tr, utts)
    assert 0.9 < sa["accuracy"] < 0.995, sa


def test_verify_flags():
    tr = timed_truth()
    utts = assemble(fake_asr(tr), fake_diar(tr))
    tpl = ["主訴", "経過", "所見", "支援方針", "次回予定"]
    summary = {"items": [
        {"name": "主訴", "text": "朝起きるのがつらい。", "evidence": ["u002", "u004"]},
        {"name": "経過", "text": "夜中に目覚めることは減った。", "evidence": ["u999"]},
        {"name": "所見", "text": "午後に入力の誤りが増える。", "evidence": []},
        {"name": "支援方針", "text": "（会話中に該当なし）", "evidence": []},
        {"name": "感想", "text": "x", "evidence": ["u001"]},
    ]}
    r = verify(summary, utts, tpl)
    f = {i["name"]: i["flags"] for i in r["items"]}
    assert f["主訴"] == []
    assert "存在しない番号: u999" in f["経過"] and "根拠なし" in f["経過"]
    assert f["所見"] == ["根拠なし"]
    assert f["支援方針"] == []
    assert "テンプレート外の項目" in f["感想"]
    assert r["missing_items"] == ["次回予定"]


def test_prompt():
    tr = timed_truth()
    utts = assemble(fake_asr(tr), fake_diar(tr))
    p = build_prompt(utts, ["主訴", "次回予定"], {"SPEAKER_01": "支援者", "SPEAKER_00": "利用者"})
    assert "[u001 00:00 支援者]" in p and "evidence" in p


if __name__ == "__main__":
    n = 0
    for k, v in list(globals().items()):
        if k.startswith("test_"):
            v(); n += 1; print("ok", k)
    print(f"{n} tests passed")
