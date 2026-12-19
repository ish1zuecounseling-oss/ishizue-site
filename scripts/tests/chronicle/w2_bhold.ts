// W2:B の要素・保留がゴールデン(W1 完了時点)と一致するかの確認
//   npx tsx scripts/tests/chronicle/w2_bhold.ts
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEQS, runSeq } from './seq_w2_bhold'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const golden = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'w2_bhold_golden.json'), 'utf8')) as { seqs: { name: string; steps: unknown[] }[] }

T('ゴールデンの推移の数が定義と同じ', golden.seqs.length === SEQS.length, `${golden.seqs.length} / ${SEQS.length}`)
for (const s of SEQS) {
  const g = golden.seqs.find(x => x.name === s.name)
  const now = runSeq(s)
  const a = JSON.stringify(now), b = JSON.stringify(g?.steps)
  T(`ゴールデンと一致:${s.name}`, !!g && a === b, g ? firstDiff(a, b) : 'ゴールデンにない')
}
function firstDiff(a: string, b: string) {
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  return `位置 ${i}:今「${a.slice(Math.max(0, i - 40), i + 60)}」/ ゴールデン「${b.slice(Math.max(0, i - 40), i + 60)}」`
}
console.log(`\n合計 OK ${ok} / NG ${ng}`)
