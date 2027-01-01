/**
 * darkTone.js — 記事ページの暗い配色(ダークブラウン)を、今の配色から自動で作る PostCSS の部品(2027-01-01)
 * <html data-tone="dark"> のときだけ効く。明るい配色の指定は1つも変えない。
 * 1. 色の指定があるすべてのルールに、暗い色に置きかえた控えを足す
 * 2. TSXの style に直書きされた色は、ソースから色を集めて、同じ規則で置きかえる
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = 'html[data-tone="dark"]';
const COLOR = /#[0-9a-f]{3,8}\b|rgba?\([^()]*(?:\([^()]*\)[^()]*)*\)/gi;

function parse(text) {
  if (text[0] === "#") {
    let h = text.slice(1);
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return { rgb: [n(0), n(2), n(4)], alpha: h.length === 8 ? n(6) / 255 : 1, tail: null };
  }
  const m = text.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*(.+))?\)$/i);
  if (!m) return null;
  const tail = m[4]?.trim() ?? null;
  const num = tail === null ? 1 : tail.startsWith("var(") ? 1 : tail.endsWith("%") ? parseFloat(tail) / 100 : parseFloat(tail);
  return { rgb: [+m[1], +m[2], +m[3]], alpha: num, tail };
}
function hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l, d];
}
function fromHsl(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r, g, b].map((v) => Math.round((v + m) * 255));
}
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const GROUND = "#1b120b", INK = "#ede3d0", PAPER = "#f2e9d8", SUB = "#b3a184", HAIR = "#3d2e1f", GREEN = "#21473a", CARE = "#3a2611";

/** role: bg(面) / tx(文字) / bd(線) */
export function darkColor(text, role) {
  const c = parse(text);
  if (!c) return text;
  const [h, s, l, d] = hsl(c.rgb);
  const brown = d < 0.09 || (h >= 15 && h <= 50 && d < 0.2);
  let out = null;
  if (role === "tx" && c.alpha < 0.65 && l < 0.5 && c.tail && !c.tail.startsWith("var(")) c.alpha = 0.65, c.tail = "0.65";   // 薄くした文字は、暗い地では沈むので濃くする
  if (role === "bg") {
    if (c.alpha < 0.3) return text;
    // 明るい面は、色の面を作らずに、どれも地の色にそろえる(区切りは細い線と余白で見せる)
    if (l > 0.9 && h >= 35 && h <= 60 && d > 0.07) out = hex(CARE);   // うすい黄色の面(安全案内・注意)は、面の色を残す
    else if (l > 0.8) out = hex(c.rgb[0] === 231 && c.rgb[1] === 229 ? HAIR : GROUND);
    else if (c.rgb.join() === "53,107,84") out = hex(GREEN);
    else if (brown && l < 0.15) out = hex("#150d08");
    else if (brown && l < 0.35) out = hex("#75634f");
  } else if (role === "tx") {
    if (brown) {
      if (l < 0.2) out = hex(PAPER);
      else if (l < 0.32) out = hex(INK);
      else if (l < 0.47) out = hex("#c9b89c");
      else if (l < 0.7) out = hex(SUB);
    } else if (l < 0.55) out = h > 130 && h < 175 ? hex("#93b3a1") : fromHsl(h, Math.min(Math.max(s * 0.6, 0.25), 0.45), 0.74);
  } else if (role === "bd") {
    if (c.alpha < 0.5) return text;
    if (c.rgb.join() === "53,107,84") out = hex(GREEN);
    else if (l > 0.7 && h >= 10 && h <= 60 && s > 0.5) out = hex("#a67f4a");   // 注意・安全案内の枠は、見つけやすい色を残す
    else if (l > 0.8) out = hex(HAIR);
    else if (brown && l > 0.55) out = hex("#6b5a49");
    else if (brown) out = hex("#8a7866");
  }
  if (!out) return text;
  return c.tail === null ? (c.alpha < 1 ? `rgba(${out.join(", ")}, ${+c.alpha.toFixed(3)})` : `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`) : `rgb(${out.join(" ")} / ${c.tail})`;
}

function roleOf(prop) {
  if (/^(background|background-color|background-image|--tw-gradient-(from|to|stops))$/.test(prop)) return "bg";
  if (/^(color|text-decoration-color|fill|stroke|caret-color)$/.test(prop)) return "tx";
  if (/^(border|outline)(-|$)/.test(prop) && !/(radius|width|style|collapse|spacing|offset)/.test(prop)) return "bd";
  return null;
}

/** TSXに直書きされた色を集めて、style属性で見分けるルールを作る */
function inlineRules(dir) {
  const colors = new Set(), gradients = new Set();
  const visit = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) { if (f.name !== "admin") visit(p); continue; }
      if (!p.endsWith(".tsx") && !p.endsWith(".ts")) continue;
      const src = fs.readFileSync(p, "utf8");
      for (const m of src.matchAll(/linear-gradient\([^"'`$]+\)/g)) gradients.add(m[0]);
      for (const m of src.matchAll(COLOR)) colors.add(m[0]);
    }
  };
  visit(dir);
  let css = "";
  for (const raw of colors) {
    const c = parse(raw);
    if (!c) continue;
    const live = c.alpha < 1 ? `rgba(${c.rgb.join(", ")}, ${c.alpha})` : `rgb(${c.rgb.join(", ")})`;
    // 組み立てたHTMLでは「色:値」(空白なし・元の書き方)、画面で作られた部分では「色: 値」(空白あり・rgb)になる
    const rule = (sels, prop, role) => {
      const v = darkColor(raw, role);
      if (v !== raw) css += `${sels.map((s) => `${ROOT} [style${s} i]`).join(",")}{${prop}:${v}!important}\n`;
    };
    const q = (s) => `*="${s}"`;
    rule([q(`background:${raw}`), q(`background-color:${raw}`), q(`background: ${live}`), q(`background-color: ${live}`)], "background-color", "bg");
    rule([`^="color:${raw}"`, q(`;color:${raw}`), `^="color: ${live}"`, q(`; color: ${live}`)], "color", "tx");
    rule([q(`solid ${raw}`), q(`dashed ${raw}`), q(`border-color:${raw}`), q(`solid ${live}`), q(`dashed ${live}`), q(`border-color: ${live}`)], "border-color", "bd");
  }
  for (const g of gradients) {
    const v = g.replace(COLOR, (x) => darkColor(x, "bg"));
    const live = g.replace(COLOR, (x) => { const c = parse(x); return c ? `rgb(${c.rgb.join(", ")})` : x; });
    if (v !== g) css += `${ROOT} [style*="${g}" i],${ROOT} [style*="${live}" i]{background-image:${v}!important}\n`;
  }
  return css;
}

const plugin = ({ src = "src" } = {}) => ({
  postcssPlugin: "ishizue-dark-tone",
  OnceExit(root, { parse: parseCss }) {
    const vars = {};
    root.walkDecls(/^--(art|color|flow)-/, (d) => { vars[d.prop] = d.value; });
    const solve = (v) => v.replace(/var\((--(?:art|color|flow)-[a-z-]+)\)/g, (x, n) => vars[n] ?? x);
    const rules = [];
    root.walkRules((r) => { if (!(r.parent.type === "atrule" && /keyframes$/.test(r.parent.name)) && !r.selector.includes("data-tone")) rules.push(r); });
    for (const r of rules) {
      const decls = [];
      r.each((d) => {
        if (d.type !== "decl") return;
        const role = roleOf(d.prop);
        if (role) decls.push(d.clone({ value: solve(d.value).replace(COLOR, (x) => darkColor(x, role)) }));
        else if (/^--tw-(bg|text|border)-opacity$/.test(d.prop)) decls.push(d.clone());
      });
      if (!decls.some((d) => !d.prop.startsWith("--tw-") || d.prop.includes("gradient"))) continue;
      const twin = r.clone({ selectors: r.selectors.map((s) => (/^(html|:root)$/.test(s) ? ROOT : `${ROOT} ${s}`)) });
      twin.removeAll();
      twin.append(...decls);
      r.after(twin);
    }
    root.append(parseCss(inlineRules(src)));
  },
});
plugin.postcss = true;
export default plugin;
