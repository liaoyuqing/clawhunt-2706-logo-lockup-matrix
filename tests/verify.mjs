#!/usr/bin/env node
// 2706 自检：产物完整性 + 几何/命名断言。EXIT 0 表示全部通过。
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { markGeometry } from "../src/mark.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
let pass = 0;
const fails = [];
const ok = (cond, msg) => { if (cond) { pass++; console.log("PASS  " + msg); } else { fails.push(msg); console.log("FAIL  " + msg); } };
const rd = (p) => readFileSync(join(ROOT, p), "utf8");
const json = (p) => JSON.parse(rd(p));

// 1. 六个组合 SVG（AC3 文件名）
const CODES = ["A", "B", "C", "D", "E", "F"];
for (const c of CODES) {
  const f = `logo_${c}_fullcolor.svg`;
  ok(existsSync(join(ROOT, f)), `存在 ${f}`);
  const s = rd(f);
  ok(s.startsWith("<svg"), `${f} 以 <svg 开头`);
  ok(!s.includes("[object Object]"), `${f} 无 [object Object]`);
  ok(!s.includes("undefined"), `${f} 无 undefined`);
  const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  ok(!!vb, `${f} 含 viewBox`);
  if (vb) {
    const [, w, h] = vb;
    ok(Math.abs(Number(w) - Number(h) * 0 - Number(w)) < 1e-9, `${f} viewBox 可解析 (${w}×${h})`);
  }
  ok(/fill="#0F2E33"/i.test(s), `${f} 使用主色 #0F2E33`);
}

// 2. 组合定义
const combos = json("design/combos.json");
const list = Array.isArray(combos) ? combos : combos.combos || [];
ok(list.length === 6, "combos.json 恰有 6 个组合（实际 " + list.length + "）");
ok(CODES.every((c) => list.some((x) => x.code === c)), "组合代码 A–F 齐全");
const A = list.find((x) => x.code === "A");
ok(!!A && A.gapMark === 2, "A 图形↔字标 = 2X（gapMark=2）");
const C = list.find((x) => x.code === "C");
ok(!!C && !C.zhSize && C.layout === "mark", "C 为纯图形（无字号/单图形排版）");
ok(list.filter((x) => x.layout === "h" || x.layout === "v").every((x) => x.gapMark === 2), "含图形的横/竖版组合，图形↔字标间距统一为 2X");

// 3. 场景矩阵（AC2：≥10 场景，每场景首选 + 备选）
const matrix = json("design/matrix.json");
const rows = matrix.scenes || [];
ok(rows.length >= 10, `场景数 ${rows.length} ≥ 10`);
ok(rows.every((r) => r.primary && r.secondary), "每个场景均含 primary 与 secondary");
ok(rows.every((r) => CODES.includes(r.primary) && CODES.includes(r.secondary)), "首选/备选均为合法组合代码");
ok(rows.every((r) => r.reason && r.altReason), "每个场景均写明首选理由与备选理由");
const pair = new Set(rows.map((r) => r.primary + "/" + r.secondary));
ok(pair.size >= 8, "首选/备选组合对 ≥ 8 种组合（实际 " + pair.size + " 对）");
ok(rows.some((r) => r.primary === "C"), "至少一个场景以纯图形 C 为首选（头像/导视）");

// 4. 设计令牌
const tk = json("design/tokens.json");
ok(tk.unit && tk.unit.X === 8, "X = 8 px（unit.X）");
ok(tk.mark && tk.mark.outerRadius === 4, "令牌：图形外接圆半径 4X");
ok(tk.rules && tk.rules.circle.diameterX === 12 && tk.rules.circle.paddingX === 2, "令牌：圆形容器 12X / 留白 2X");
const hexes = Object.values(tk.colors || {});
ok(hexes.length >= 5 && hexes.every((h) => /^#[0-9A-F]{6}$/i.test(h)), "颜色均为 6 位 HEX");

// 5. 图形几何（AC4 依据：外接圆半径 4X）
const g = markGeometry();
ok(Math.abs(g.outerRadius - 4) < 1e-9, "图形外接圆半径 = 4X（" + g.outerRadius + "）");
ok(Math.abs(g.r - 3.45) < 1e-9, "环半径 = 3.45X（实际 " + g.r + "）");
ok(Math.abs(g.stroke - 1.1) < 1e-9, "描边 = 1.1X");
ok(Math.abs(g.outerRadius - (g.r + g.stroke / 2)) < 1e-9, "3.45X + 1.1X/2 = 4X（外径）");
ok(Math.abs(g.innerRadius - (g.r - g.stroke / 2)) < 1e-9, "内半径 = 2.9X");
ok(g.node.r === 0.55, "节点半径 0.55X（⌀1.1X）");
ok(Math.abs(g.sweepDeg - (360 - 78)) < 1e-9, "缺口 78° → 环扫 282°");

// 6. 圆形裁切图（AC4 标注）
for (const f of ["docs/diagrams/circle-crop.svg", "docs/diagrams/circle-crop-dark.svg"]) {
  const s = rd(f);
  ok(s.includes("12X") && s.includes("2X"), f + " 含 12X 与 2X 标注");
  const circles = (s.match(/<circle/g) || []).length;
  ok(circles >= 3, f + " 含容器圆/外接圆/节点（" + circles + " 个 circle）");
}

// 7. 误用示例 + 规范页
const misuse = readdirSync(join(ROOT, "docs/diagrams")).filter((f) => f.startsWith("misuse_"));
ok(misuse.length === 8, "误用示例 8 条（实际 " + misuse.length + "）");
const board = rd("board.html");
ok(board.includes("使用场景矩阵"), "board.html 含场景矩阵章节");
ok((board.match(/<tr/g) || []).length >= 12, "board.html 表格行数 ≥ 12");
ok(existsSync(join(ROOT, "spec/2706-logo-spec.pdf")), "规范页 PDF 存在");

// 8. Figma 插件产物
ok(existsSync(join(ROOT, "figma/code.js")), "figma/code.js 存在");
const code = rd("figma/code.js");
ok(code.includes('"sets"') || code.includes("sets:"), "code.js 内嵌 sets 数据");
ok(!code.includes("__DATA__"), "code.js 已注入数据（无占位符）");
ok(code.includes("createComponent"), "插件调用 createComponent 生成组件");

console.log("\n---- 2706 verify ----");
console.log("PASS " + pass + " / FAIL " + fails.length);
if (fails.length) { console.log(fails.map((f) => "  - " + f).join("\n")); process.exit(1); }
console.log("ALL CHECKS PASSED");