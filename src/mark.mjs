// 标志图形的几何定义：全部以 X 为单位，一处定义、三处复用（SVG / 规范页 / Figma）。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
export const readJSON = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
export const tokens = readJSON("design/tokens.json");
export const combos = readJSON("design/combos.json");
export const matrix = readJSON("design/matrix.json");

const rad = (d) => (d * Math.PI) / 180;
export const round = (n, p = 3) => Number(Number(n).toFixed(p));
const M = tokens.mark;

export function markGeometry() {
  const { cx, cy, r, stroke } = M.ring;
  const half = M.gap.spanDeg / 2;
  const start = M.gap.centerDeg + half;
  const end = M.gap.centerDeg - half + 360;
  const pt = (a) => [round(cx + r * Math.cos(rad(a))), round(cy + r * Math.sin(rad(a)))];
  const [x1, y1] = pt(start);
  const [x2, y2] = pt(end);
  return {
    cx, cy, r, stroke,
    outerRadius: round(r + stroke / 2, 3),
    innerRadius: round(r - stroke / 2, 3),
    startDeg: round(start),
    sweepDeg: round(end - start),
    node: {
      x: round(cx + M.node.radius * Math.cos(rad(M.gap.centerDeg))),
      y: round(cy + M.node.radius * Math.sin(rad(M.gap.centerDeg))),
      r: M.node.r
    }
  };
}

// 绝对坐标版本的路径（供 SVG 与 Figma vectorPaths 共用，无 transform）
export function markPathD({ ox = 0, oy = 0, size = 8 } = {}) {
  const g = markGeometry();
  const k = size / 8;
  const cx = ox + g.cx * k, cy = oy + g.cy * k, r = g.r * k;
  const half = M.gap.spanDeg / 2;
  const a1 = rad(g.startDeg), a2 = rad(g.startDeg + g.sweepDeg);
  const x1 = round(cx + r * Math.cos(a1)), y1 = round(cy + r * Math.sin(a1));
  const x2 = round(cx + r * Math.cos(a2)), y2 = round(cy + r * Math.sin(a2));
  return `M ${x1} ${y1} A ${round(r)} ${round(r)} 0 1 1 ${x2} ${y2}`;
}

export function markElements({ ox = 0, oy = 0, size = 8, color, role = "mark" } = {}) {
  const g = markGeometry();
  const k = size / 8;
  return [
    { kind: "path", d: markPathD({ ox, oy, size }), fill: "none", stroke: color, strokeWidth: round(g.stroke * k), linecap: "round", role: role + "-ring" },
    { kind: "circle", cx: round(ox + g.node.x * k), cy: round(oy + g.node.y * k), r: round(g.node.r * k), fill: color, role: role + "-node" }
  ];
}
