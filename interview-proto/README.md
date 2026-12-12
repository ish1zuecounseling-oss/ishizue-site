# 面談記録アプリ 試作（P0・P1）

作成：石橋｜2026-12-12
**ダミー音声専用。実在の面談音声には使わない。** 音声も文字も、この機械の外に送らない作りにしてある。

## 中身

| ファイル | 役割 | この環境での確認 |
|---|---|---|
| data/dummy_script_10min.txt | ダミー台本（架空。71発言、約8〜10分） | 済 |
| irec/script_to_truth.py | 台本 → 正解データ（truth.json） | 済 |
| irec/make_audio_mac.py | 【Mac】読み上げ機能で2人の声の会話音声と正解時刻を作る | 未（Mac が必要） |
| irec/transcribe.py | 文字起こし（faster-whisper。kotoba-whisper / large-v3-turbo） | 未（モデル取得不可） |
| irec/diarize.py | 話者分離（pyannote community-1。話者数2の指定可） | 未（モデル取得不可） |
| irec/assemble.py | 単語に話者を割り当て、番号付きの発言一覧を作る | 済（合成データ） |
| irec/summarize.py | テンプレート要約（根拠番号付き）。手元のAI（Ollama）だけに送る。localhost 以外は拒否する | 文面の生成のみ済 |
| irec/verify.py | 根拠の照合（根拠なし・存在しない番号・項目の過不足） | 済（合成データ） |
| irec/evaluate.py | 精度（文字誤り率、話者の正解率）と処理時間の集計 | 済（合成データ） |
| tests/test_offline.py | 上の「済」の試験（6件） | 6件合格 |

## Mac での実行手順（案）

```
# 準備（一度だけ）
brew install ffmpeg python
python3 -m venv .venv && source .venv/bin/activate
pip install faster-whisper pyannote.audio torch
# pyannote は Hugging Face で利用条件に同意し、トークンを作って HF_TOKEN に入れる（画面に出さない）
# 要約を試すなら Ollama を入れ、日本語に強いモデルを1つ取得する（例: ollama pull qwen2.5:14b）

# 実行
python -m irec.script_to_truth data/dummy_script_10min.txt out/truth.json
python -m irec.make_audio_mac out/truth.json out/dummy.wav --voice-s Otoya --voice-u Kyoko
python -m irec.transcribe out/dummy.wav out/asr_kotoba.json --model kotoba-tech/kotoba-whisper-v2.0-faster
python -m irec.transcribe out/dummy.wav out/asr_turbo.json --model large-v3-turbo
python -m irec.diarize out/dummy.wav out/diar.json --speakers 2
python -m irec.assemble out/asr_kotoba.json out/diar.json out/utt.json
python -m irec.evaluate out/truth.json out/asr_kotoba.json out/utt.json out/eval_kotoba.json
python -m irec.summarize out/utt.json out/summary.json --names SPEAKER_00=利用者,SPEAKER_01=支援者
python -m irec.verify out/summary.json out/utt.json out/verify.json
```

人が台本を読み上げた録音（ボイスメモ）を使う場合は make_audio_mac を飛ばし、録音ファイルを m4a から wav に変換して使う（`ffmpeg -i rec.m4a -ar 16000 -ac 1 out/dummy.wav`）。この場合、正解の時刻がないので、話者の正解率は測れない。文字誤り率だけを測る。

## ライセンスの表示

- Whisper：MIT／kotoba-whisper：Apache-2.0／faster-whisper：MIT
- pyannote community-1：CC-BY-4.0（アプリ内に出典の表示が必要）
