// SVG 渲染：同一套元素模型输出干净标志、标注图、误用示例与圆形裁切示意图。
import { tokens } from "./mark.mjs";
import { markElements, markGeometry } from "./mark.mjs";
import { X, RULES } from "./layout.mjs";

const C = tokens.colors;
const FONT_ZH = tokens.type.zh.family;
const FONT_EN = tokens.type.en.family;
const BASELINE = { zh: 0.82, en: 0.78 };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const n = (v) => Number(Number(v).toFixed(3));

function textEl(t) {
  const baseline = t.top + (BASELINE[t.family] || 0.8) * t.size;
  const anchor = t.align === "center" ? "middle" : "start";
  const x = t.align === "center" ? t.x : t.x;
  const weight = t.weight || (t.family === "zh" ? 600 : 700);
  const spacing = t.tracking ? n(t.tracking * t.size) : 0;
  return `<text x="${n(x)}" y="${n(baseline)}" font-family='${t.family === "zh" ? FONT_ZH : FONT_EN}' font-size="${n(t.size)}" font-weight="${weight}" text-anchor="${anchor}" letter-spacing="${spacing}" textLength="${n(t.width)}" lengthAdjust="spacing" fill="${t.fill || C.ink}">${esc(t.content)}</text>`;
}

function circleEl(e) {
  return `<circle cx="${n(e.cx)}" cy="${n(e.cy)}" r="${n(e.r)}" fill="${e.fill || "none"}"${e.stroke ? ` stroke="${e.stroke}" stroke-width="${n(e.strokeWidth)}"` : ""}/>`;
}

function pathEl(e) {
  return `<path d="${e.d}" fill="${e.fill || "none"}"${e.stroke ? ` stroke="${e.stroke}" stroke-width="${n(e.strokeWidth)}" stroke-linecap="${e.linecap || "butt"}"` : ""}/>`;
}

export function toSvgBody(elements) {
  return elements
    .map((e) => (typeof e === "string" ? e : e.kind === "text" ? textEl(e) : e.kind === "circle" ? circleEl(e) : pathEl(e)))
    .join("\n  ");
}

export function logoSvg(combo, { dark = false } = {}) {
  const ink = dark ? C.paper : C.ink;
  const muted = dark ? "rgba(255,255,255,0.72)" : C.muted;
  const els = [];
  if (combo.mark) els.push(...markElements({ ox: combo.mark.x, oy: combo.mark.y, size: 8, color: ink }));
  for (const l of combo.lines) {
    els.push({ ...l, kind: "text", fill: l.role === "tagline" ? muted : l.role === "en" ? (dark ? "rgba(255,255,255,0.86)" : C.ink) : ink });
  }
  const w = n(combo.width), h = n(combo.height);
  return { w, h, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${n(w * X)}" height="${n(h * X)}" role="img" aria-label="栖集空间 标志组合 ${combo.code} ${esc(combo.name)}">
  <title>栖集空间 标志组合 ${combo.code}</title>
  <desc>组合 ${combo.code}：${esc(combo.name)}；1X = ${X} px（本文件 viewBox 以 X 为单位）。</desc>
  <g id="logo-${combo.code}" fill="none">
  ${toSvgBody(els)}
  </g>
</svg>
` };
}

// ---- 标注工具 ----
function dimH(x1, x2, y, label, color, { above = true } = {}) {
  const t = 0.35;
  const mid = (x1 + x2) / 2;
  return [
    `<path d="M ${n(x1)} ${n(y - t)} L ${n(x1)} ${n(y + t)} M ${n(x2)} ${n(y - t)} L ${n(x2)} ${n(y + t)} M ${n(x1)} ${n(y)} L ${n(x2)} ${n(y)}" stroke="${color}" stroke-width="0.06" fill="none"/>`,
    `<text x="${n(mid)}" y="${n(above ? y - 0.28 : y + 0.95)}" font-family='${FONT_EN}' font-size="0.72" font-weight="600" text-anchor="middle" fill="${color}">${esc(label)}</text>`
  ].join("\n  ");
}
function dimV(y1, y2, x, label, color) {
  const t = 0.35;
  const mid = (y1 + y2) / 2;
  return [
    `<path d="M ${n(x - t)} ${n(y1)} L ${n(x + t)} ${n(y1)} M ${n(x - t)} ${n(y2)} L ${n(x + t)} ${n(y2)} M ${n(x)} ${n(y1)} L ${n(x)} ${n(y2)}" stroke="${color}" stroke-width="0.06" fill="none"/>`,
    `<text x="${n(x + 0.22)}" y="${n(mid + 0.25)}" font-family='${FONT_EN}' font-size="0.72" font-weight="600" fill="${color}">${esc(label)}</text>`
  ].join("\n  ");
}

// 标注版：干净标志 + 安全空间虚线 + 以 X 计的间距尺寸线
export function annotatedSvg(combo, { dark = false } = {}) {
  const padL = 6, padT = 5.5, padR = 6.5, padB = 6.5;
  const w = combo.width, h = combo.height;
  const vw = w + padL + padR, vh = h + padT + padB;
  const ox = padL, oy = padT;
  const ink = dark ? C.paper : C.ink;
  const guide = dark ? "rgba(255,255,255,0.45)" : C.line;
  const dimc = dark ? "rgba(255,255,255,0.8)" : C.muted;
  const els = [];

  // 安全空间虚线框（2X）
  const cs = RULES.clearSpaceX;
  els.push(`<rect x="${n(ox - cs)}" y="${n(oy - cs)}" width="${n(w + cs * 2)}" height="${n(h + cs * 2)}" fill="none" stroke="${guide}" stroke-width="0.05" stroke-dasharray="0.5 0.35"/>`);
  // 1X 栅格（仅图形区）
  if (combo.mark) {
    const gx = ox + combo.mark.x, gy = oy + combo.mark.y;
    let grid = "";
    for (let i = 0; i <= 8; i++) {
      grid += `M ${n(gx + i)} ${n(gy)} V ${n(gy + 8)} M ${n(gx)} ${n(gy + i)} H ${n(gx + 8)} `;
    }
    els.push(`<path d="${grid}" stroke="${guide}" stroke-width="0.035" fill="none" opacity="0.55"/>`);
  }

  // 标志本体
  if (combo.mark) els.push(...markElements({ ox: ox + combo.mark.x, oy: oy + combo.mark.y, size: 8, color: ink }));
  for (const l of combo.lines) els.push({ ...l, kind: "text", x: ox + l.x, top: oy + l.top, fill: l.role === "tagline" ? (dark ? "rgba(255,255,255,0.7)" : C.muted) : ink });

  // 尺寸线
  if (combo.mark) {
    els.push(dimH(ox, ox + 8, oy + 8 + 1.6, "8X", dimc, { above: false }));
    els.push(dimV(oy, oy + 8, ox - 1.9, "8X", dimc));
  }
  if (combo.gapMark) {
    const x1 = ox + 8, x2 = ox + 8 + combo.gapMark;
    els.push(dimH(x1, x2, oy - 1.4, `${combo.gapMark}X`, dimc));
  }
  if (combo.gapZhEn) {
    const y1 = oy + (combo.lines[0]?.top || 0) + combo.zhSize;
    const y2 = y1 + combo.gapZhEn;
    els.push(dimV(y1, y2, ox + w + 0.9, `${combo.gapZhEn}X`, dimc));
  }
  // 安全空间 2X 标注（左上）
  els.push(dimV(oy - cs, oy, ox - 0.7, "2X", dimc));
  // 总宽
  els.push(dimH(ox, ox + w, oy + h + 3.4, `${n(w)}X`, dimc, { above: false }));
  if (combo.layout === "v") els.push(dimV(oy, oy + h, ox - 3.4, `${n(h)}X`, dimc));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(vw)} ${n(vh)}" width="${n(vw * X)}" height="${n(vh * X)}" role="img" aria-label="标志组合 ${combo.code} 间距标注">
  <title>标志组合 ${combo.code} 间距标注（X 单位）</title>
  <g fill="none">
  ${toSvgBody(els)}
  </g>
</svg>
`;
}

// 图形构成栅格图
export function markGridSvg() {
  const vw = 27, vh = 17.4;
  const ox = 6.4, oy = 4.4;
  const els = [];
  let grid = "";
  for (let i = 0; i <= 8; i++) grid += `M ${n(ox + i)} ${n(oy)} V ${n(oy + 8)} M ${n(ox)} ${n(oy + i)} H ${n(ox + 8)} `;
  els.push(`<path d="${grid}" stroke="${C.line}" stroke-width="0.04" fill="none"/>`);
  els.push(`<rect x="${n(ox)}" y="${n(oy)}" width="8" height="8" fill="none" stroke="${C.line}" stroke-width="0.08" stroke-dasharray="0.4 0.3"/>`);
  els.push(...markElements({ ox, oy, size: 8, color: C.ink }));
  const g = markGeometry();
  els.push(dimH(ox, ox + 8, oy + 8 + 1.0, "8X", C.muted, { above: false }));
  els.push(dimV(oy, oy + 8, ox - 1.3, "8X", C.muted));
  els.push(dimV(oy + 4 - g.outerRadius, oy + 4 + g.outerRadius, ox + 8 + 1.5, "外径 4X", C.muted));
  els.push(`<text x="0.4" y="2.4" font-family='${FONT_ZH}' font-size="1" font-weight="600" fill="${C.ink}">图形构成 · 8X 栅格</text>`);
  els.push(`<text x="0.4" y="15.1" font-family='${FONT_ZH}' font-size="0.82" fill="${C.ink}">环 3.45X · 描边 1.1X · 缺口 78° · 节点 ⌀1.1X</text>`);
  els.push(`<text x="0.4" y="16.4" font-family='${FONT_ZH}' font-size="0.78" fill="${C.muted}">外径 = 3.45X + 0.55X = 4.00X，图形外接圆半径恰为 4X</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(vw)} ${n(vh)}" width="${n(vw * X)}" height="${n(vh * X)}" role="img" aria-label="图形构成栅格">
  <title>图形构成（8X 栅格）</title><g fill="none">
  ${toSvgBody(els)}
  </g></svg>`;
}

// 圆形裁切示意图：容器 12X、图形 8X、四向留白 2X
export function circleSvg({ dark = false, annotate = true } = {}) {
  const d = RULES.circle.diameterX, m = 8;
  const vw = 20, vh = 19.8;
  const cx = 9.6, cy = 9.2;
  const bg = dark ? C.deep : C.soft;
  const ink = dark ? C.paper : C.ink;
  const dimc = dark ? "rgba(255,255,255,0.85)" : C.muted;
  const els = [];
  els.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${d / 2}" fill="${bg}" stroke="${C.line}" stroke-width="0.06"/>`);
  els.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${d / 2}" fill="none" stroke="${C.accent}" stroke-width="0.09" stroke-dasharray="0.6 0.35" opacity="0.9"/>`);
  // 图形外接圆（半径 4X）
  els.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${m / 2}" fill="none" stroke="${dimc}" stroke-width="0.04" stroke-dasharray="0.25 0.3" opacity="0.8"/>`);
  els.push(...markElements({ ox: cx - m / 2, oy: cy - m / 2, size: m, color: ink }));
  if (annotate) {
    els.push(dimH(cx - d / 2, cx - m / 2, cy + d / 2 + 1.1, "2X", dimc, { above: false }));
    els.push(dimH(cx + m / 2, cx + d / 2, cy + d / 2 + 1.1, "2X", dimc, { above: false }));
    els.push(dimV(cy - d / 2, cy - m / 2, cx + d / 2 + 1.1, "2X", dimc));
    els.push(dimV(cy + m / 2, cy + d / 2, cx + d / 2 + 1.1, "2X", dimc));
    els.push(dimH(cx - d / 2, cx + d / 2, cy - d / 2 - 1.1, "12X 容器", dimc));
    els.push(dimV(cy - m / 2, cy + m / 2, cx - d / 2 - 1.1, "8X", dimc));
    els.push(`<text x="${n(cx)}" y="${n(cy + d / 2 + 2.7)}" font-family='${FONT_ZH}' font-size="0.82" font-weight="600" text-anchor="middle" fill="${dark ? C.paper : C.ink}">四向留白均为 2X：12X − 8X = 2X + 2X</text>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(vw)} ${n(vh)}" width="${n(vw * X)}" height="${n(vh * X)}" role="img" aria-label="圆形裁切留白示意">
  <title>圆形裁切：四向留白 2X</title><g fill="none">
  ${toSvgBody(els)}
  </g></svg>`;
}