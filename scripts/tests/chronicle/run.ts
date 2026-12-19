/**
 * 成長の書(管理画面)の単体確認をまとめて走らせる。
 *   npx tsx scripts/tests/chronicle/run.ts
 * - 各ファイルは「合計 OK n / NG m」を最後に出す。NG が1件でもあれば終了コード 1。
 * - 利用者のデータ(localStorage)は使わない。記録の確認は fixtures の合成データだけで行う。
 * - ビルド(npm run build)には含めない。
 */
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
// 2026-12-19:構造化出力【A2】(a2proto_・a2s_・a2b_・a2c_・a2d_・a2e_)と P1 #16(spec16_)の確認も、通常の回帰確認に入れる
const files = readdirSync(here).filter((f) => /^(v\d+|w\d+|a2proto|a2s|a2b|a2c|a2d|a2e|spec16)_.*\.c?ts$/.test(f)).sort()
let ok = 0
let ng = 0
let broken = 0
for (const f of files) {
  let out = ''
  try {
    out = execFileSync('npx', ['tsx', join(here, f)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  } catch (e) {
    out = String((e as { stdout?: string }).stdout ?? '') + String((e as { stderr?: string }).stderr ?? '')
  }
  const m = out.match(/合計 OK (\d+) \/ NG (\d+)/)
  if (!m) {
    broken++
    console.log(`!! ${f}: 結果を読めなかった\n${out.slice(-800)}`)
    continue
  }
  ok += Number(m[1])
  ng += Number(m[2])
  for (const line of out.split('\n')) if (line.startsWith('NG ')) console.log(`${f}: ${line}`)
  console.log(`${f}: OK ${m[1]} / NG ${m[2]}`)
}
console.log(`\n全体 OK ${ok} / NG ${ng}${broken ? ` / 読めなかったファイル ${broken}` : ''}`)
if (ng > 0 || broken > 0) process.exit(1)
