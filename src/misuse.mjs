// 误用示例：每条都以真实矢量重绘「错误做法」，便于规范页与 Figma 页并列展示。
import { tokens } from "./mark.mjs";
import { logoSvg, n } from "./svg.mjs";
import { allCombos, X } from "./layout.mjs";

const C = tokens.colors;
const FONT_ZH = tokens.type.zh.family;
const FONT_EN = tokens.type.en.family;
const combos = Object.fromEntries(allCombos().map((c) => [c.code, c]));

// 取干净标志的 <g> 内容
function logoInner(code, color) {
  const raw = logoSvg(combos[code]).svg;
  const m = raw.match(/<g id="logo-[^"]+"[^>]*>([\s\S]*)<\/g>/);
  return m ? m[1] : "";
}

export const MISUSE = [
  { id: "M01", title: "拉伸变形", rule: "禁止非等比缩放", detail: "图形与字标横向拉伸 40%", transform: 'transform="scale(1.4 1)"' },
  { id: "M02", title: "旋转", rule: "标志只能水平放置", detail: "整体旋转 12°", transform: 'transform="rotate(12 10 4)"' },
  { id: "M03", title: "改用非品牌色", rule: "只用规范色板", detail: "主色改为紫 #7A6FF0、辅色改为荧光绿", transform: "" },
  { id: "M04", title: "低对比背景", rule: "背景与标志对比度 ≥ 4.5:1", detail: "深松主色压在米灰 #D9D2C3 上（≈2.1:1）", transform: "" },
  { id: "M05", title: "加描边、投影、发光", rule: "不加任何图层样式", detail: "描边 0.18X + 投影 0.4X", transform: "" },
  { id: "M06", title: "安全空间不足", rule: "四向至少留 2X", detail: "只留 1X，标志贴边", transform: "" },
  { id: "M07", title: "小于最小尺寸", rule: "不小于各组合最小尺寸", detail: "A 组合压到 40 px 宽（下限 96 px）", transform: "" },
  { id: "M08", title: "拆分重组", rule: "不重排图形与字标", detail: "图形 8X + 字标另起、间距 4X", transform: "" }
];

export function misuseSvg(item) {
  const vw = 30, vh = 15;
  const ox = 3, oy = 3.2;
  const inner = logoInner("A");
  let body = "";
  const bad = C.warn;
  if (item.id === "M01" || item.id === "M02") {
    body = `<g transform="translate(${ox} ${oy})"><g ${item.transform}>${inner}</g></g>`;
    body += `<rect x="${n(ox - 2)}" y="${n(oy - 2)}" width="${n(20 * (item.id === "M01" ? 1.15 : 1))}" height="12" fill="none" stroke="${bad}" stroke-width="0.06" stroke-dasharray="0.4 0.3"/>`;
  } else if (item.id === "M03") {
    body = `<g transform="translate(${ox} ${oy})">${inner.replaceAll(C.ink, "#7A6FF0").replaceAll(C.muted, "#2FBF71")}</g>`;
  } else if (item.id === "M04") {
    body = `<rect x="${n(ox - 2)}" y="${n(oy - 2)}" width="${n(24)}" height="11.5" fill="#D9D2C3"/><g transform="translate(${ox} ${oy})">${inner}</g>`;
  } else if (item.id === "M05") {
    body = `<g transform="translate(${ox} ${oy})" filter="url(#f1)">${inner.replaceAll('stroke="' + C.ink + '"', 'stroke="' + C.ink + '" stroke-width="0.18"')}</g>`;
  } else if (item.id === "M06") {
    body = `<rect x="${n(ox - 1)}" y="${n(oy - 1)}" width="${n(combos.A.width + 2)}" height="10" fill="#FFFFFF" stroke="${bad}" stroke-width="0.07"/><g transform="translate(${ox} ${oy})">${inner}</g>`;
  } else if (item.id === "M07") {
    body = `<g transform="translate(${ox} ${oy + 1}) scale(0.25)">${inner}</g><text x="${n(ox + 6)}" y="${n(oy + 4)}" font-family='${FONT_EN}' font-size="0.7" fill="${C.muted}">40 px 宽（实际渲染）</text>`;
  } else {
    const markOnly = logoInner("C");
    body = `<g transform="translate(${ox} ${oy})">${markOnly}</g><text x="${n(ox)}" y="${n(oy + 12)}" font-family='${FONT_ZH}' font-size="2.2" font-weight="600" fill="${C.ink}">栖集空间</text>`;
  }
  const labels = `<text x="${n(ox)}" y="${n(vh - 2.2)}" font-family='${FONT_ZH}' font-size="0.92" font-weight="600" fill="${bad}">${item.id} · ${item.title}</text>
  <text x="${n(ox)}" y="${n(vh - 0.95)}" font-family='${FONT_ZH}' font-size="0.74" fill="${C.muted}">${item.detail}</text>
  <text x="${n(ox + 26)}" y="${n(vh - 2.2)}" font-family='${FONT_ZH}' font-size="0.86" font-weight="600" text-anchor="end" fill="${C.ink}">✕ ${item.rule}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${n(vw * X)}" height="${n(vh * X)}" role="img" aria-label="误用示例 ${item.id} ${item.title}">
  <title>误用 ${item.id} ${item.title}</title>
  <defs><filter id="f1" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0.25" dy="0.35" stdDeviation="0.3" flood-color="#0F2E33" flood-opacity="0.45"/></filter></defs>
  <rect x="0" y="0" width="${vw}" height="${vh}" fill="#FFFFFF"/>
  <g fill="none">${body}</g>${labels}
</svg>`;
}
