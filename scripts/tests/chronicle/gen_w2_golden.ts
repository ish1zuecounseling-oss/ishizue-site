// W2-0:B・保留のゴールデンを作る(W1 完了時点 4aa9f20 の updateTrack で1回だけ実行して保存した)。
//   npx tsx scripts/tests/chronicle/gen_w2_golden.ts
// 作り直すと W2 の変更前後の比較ができなくなるので、W2 以降は実行しない。
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEQS, runSeq } from './seq_w2_bhold'

const out = { base: '4aa9f20', note: 'W1 完了時点の updateTrack による B の要素・保留の推移(合成データ)', seqs: SEQS.map(s => ({ name: s.name, steps: runSeq(s) })) }
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'w2_bhold_golden.json'), JSON.stringify(out, null, 1) + '\n')
console.log(`保存:${out.seqs.length} 推移・${out.seqs.reduce((n, s) => n + s.steps.length, 0)} ステップ`)
