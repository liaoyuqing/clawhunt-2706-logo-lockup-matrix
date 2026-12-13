// 布局引擎：以 X 为单位计算六种组合的几何、最小尺寸与可复算的构成比例。
import { tokens, combos, matrix, markGeometry, round } from "./mark.mjs";

export const X = tokens.unit.X;
export const RULES = tokens.rules;

const WORD_W = 10;   // 字标区宽（4 个汉字 × 2.5X）
const TAG_W = 5;     // 标语占位宽（4 字 × 1.25X）

// 以行盒（line box）为基准的排版：每行高度 = 字号，行间距 = gap
export function layoutCombo(c) {
  const lines = [];
  let width, height;
  const base = { weight: "zh" };

  if (c.layout === "mark") {
    width = 8; height = 8;
  } else if (c.layout === "zh") {
    width = WORD_W; height = c.zhSize;
    lines.push({ role: "zh", content: tokens.brand.nameZh, size: c.zhSize, x: 0, top: 0, width: WORD_W, family: "zh", weight: 600, tracking: tokens.type.zh.tracking, align: "left" });
  } else if (c.layout === "v") {
    width = Math.max(8, WORD_W);
    const top = 8 + c.gapMark;
    const total = c.gapMark + c.zhSize + c.gapZhEn + c.enSize;
    height = round(8 + total);
    const cx = width / 2;
    lines.push({ role: "zh", content: tokens.brand.nameZh, size: c.zhSize, x: cx, top: 8 + c.gapMark, width: WORD_W, family: "zh", weight: 600, tracking: tokens.type.zh.tracking, align: "center" });
    lines.push({ role: "en", content: tokens.brand.nameEn, size: c.enSize, x: cx, top: 8 + c.gapMark + c.zhSize + c.gapZhEn, width: WORD_W, family: "en", weight: 700, tracking: c.enTracking, align: "center" });
  } else { // h
    width = 8 + c.gapMark + WORD_W;
    const parts = [c.zhSize, c.gapZhEn, c.enSize];
    if (c.tagline) parts.push(1, 1.25);
    const blockH = parts.reduce((a, b) => a + b, 0);
    const top = round((8 - blockH) / 2);
    let y = top;
    lines.push({ role: "zh", content: tokens.brand.nameZh, size: c.zhSize, x: 8 + c.gapMark, top: y, width: WORD_W, family: "zh", weight: 600, tracking: tokens.type.zh.tracking, align: "left" });
    y = round(y + c.zhSize + c.gapZhEn);
    lines.push({ role: "en", content: tokens.brand.nameEn, size: c.enSize, x: 8 + c.gapMark, top: y, width: WORD_W, family: "en", weight: 700, tracking: c.enTracking, align: "left" });
    if (c.tagline) {
      y = round(y + c.enSize + 1);
      lines.push({ role: "tagline", content: tokens.brand.tagline, size: 1.25, x: 8 + c.gapMark, top: y, width: TAG_W, family: "zh", weight: 500, tracking: 0.2, align: "left" });
    }
    height = 8;
  }

  const g = markGeometry();
  const hasMark = c.layout !== "zh";
  const markOffset = c.layout === "v" ? round((width - 8) / 2) : 0;
  const minTextSize = c.layout === "mark" ? null : Math.min(...[c.zhSize, c.enSize, c.tagline ? 1.25 : Infinity].filter(Boolean));

  // 最小尺寸：数字端中文字标 ≥12px、英文 ≥6px；印刷端中文 ≥3.6mm、英文 ≥1.8mm
  let minPx, minMm;
  if (c.layout === "mark") {
    minPx = 24; minMm = 8;   // 图标栅格与丝印下限：描边 1.1X ≥ 1.5px 且 ≥ 0.4mm
  } else {
    const kPx = Math.max(RULES.digitalMinZhPx / c.zhSize, c.enSize ? RULES.digitalMinEnPx / c.enSize : 0);
    const kMm = Math.max(RULES.printMinZhMm / c.zhSize, c.enSize ? RULES.printMinEnMm / c.enSize : 0);
    minPx = Math.ceil((width * kPx) / 4) * 4;
    minMm = Math.ceil(width * kMm * 10) / 10;
  }

  return {
    code: c.code,
    name: c.name,
    layout: c.layout,
    zhSize: c.zhSize,
    enSize: c.enSize,
    gapMark: c.gapMark,
    gapZhEn: c.gapZhEn,
    enTracking: c.enTracking,
    align: c.align,
    tagline: !!c.tagline,
    width: round(width),
    height: round(height),
    mark: hasMark ? { x: markOffset, y: 0, size: 8 } : null,
    lines,
    minPx,
    minMm,
    ratio: hasMark && c.layout !== "mark" ? `8 : ${WORD_W}` : c.layout === "mark" ? "1 : 1（单图形）" : `${WORD_W} : 1（单字标）`,
    clearSpace: RULES.clearSpaceX,
    minTextSize
  };
}

export function allCombos() {
  return combos.map(layoutCombo);
}

export function sceneRows() {
  return matrix.scenes.map((s) => ({ ...s }));
}
