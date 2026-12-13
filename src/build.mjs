// 构建：写出六个标志 SVG、标注图、规范页与 Figma 场景数据。
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tokens, matrix, combos as comboDefs } from "./mark.mjs";
import { allCombos, X } from "./layout.mjs";
import { logoSvg, annotatedSvg, markGridSvg, circleSvg } from "./svg.mjs";
import { MISUSE, misuseSvg } from "./misuse.mjs";
import { boardHtml } from "./board.mjs";
import { figmaScene } from "./figma-data.mjs";

const root = join(import.meta.dirname, "..");
const out = (...p) => join(root, ...p);
const combos = allCombos();

mkdirSync(out("docs", "diagrams"), { recursive: true });
mkdirSync(out("spec"), { recursive: true });

const manifest = [];
for (const c of combos) {
  const { svg } = logoSvg(c);
  const file = `logo_${c.code}_fullcolor.svg`;
  writeFileSync(out(file), svg, "utf8");
  writeFileSync(out("docs", "diagrams", `logo_${c.code}_annotated.svg`), annotatedSvg(c), "utf8");
  writeFileSync(out("docs", "diagrams", `logo_${c.code}_dark.svg`), logoSvg(c, { dark: true }).svg, "utf8");
  manifest.push({ code: c.code, file, width: c.width, height: c.height, px: [c.width * X, c.height * X], minPx: c.minPx, minMm: c.minMm, ratio: c.ratio });
}
writeFileSync(out("docs", "diagrams", "mark-grid.svg"), markGridSvg(), "utf8");
writeFileSync(out("docs", "diagrams", "circle-crop.svg"), circleSvg({}), "utf8");
writeFileSync(out("docs", "diagrams", "circle-crop-dark.svg"), circleSvg({ dark: true }), "utf8");
for (const m of MISUSE) writeFileSync(out("docs", "diagrams", `misuse_${m.id}.svg`), misuseSvg(m), "utf8");
writeFileSync(out("board.html"), boardHtml(), "utf8");

// Figma 场景数据（px 坐标，1X = 8px）
const scene = figmaScene();
writeFileSync(out("figma", "plugin-data.json"), JSON.stringify(scene, null, 1), "utf8");
writeFileSync(out("docs", "manifest.json"), JSON.stringify({ generatedAt: new Date().toISOString(), unitX: X, combos: manifest, scenes: matrix.scenes.length, misuse: MISUSE.length, files: manifest.map((m) => m.file) }, null, 2), "utf8");
console.log(`built: ${combos.length} logo svg, ${MISUSE.length} misuse svg, board.html, figma/plugin-data.json`);
