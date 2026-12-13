// Figma 场景数据：以 px 为单位（本页按 300% 展示，1X = 24 px），供插件建页。
import { tokens, matrix } from "./mark.mjs";
import { allCombos, RULES } from "./layout.mjs";
import { markPathD, markGeometry } from "./mark.mjs";
import { MISUSE } from "./misuse.mjs";

export const S = 24;              // 展示比例：1X = 24 px（300%）
const M = 80;                     // 页边距
const C = tokens.colors;
const P = { ink: C.ink, muted: C.muted, line: C.line, soft: C.soft, paper: "#FFFFFF", accent: C.accent, warn: C.warn };
const combos = allCombos();
const rgb = (hex) => hex;

const text = (name, x, y, w, h, chars, size, color = P.ink, weight = "Regular", align = "LEFT", vAlign = "CENTER") =>
  ({ op: "text", name, x, y, w, h, chars, size, color, weight, align, vAlign });
const rect = (name, x, y, w, h, fill = null, strokeColor = null, sw = 1, dash = null) =>
  ({ op: "rect", name, x, y, w, h, fill, strokeColor, sw, dash });
const frame = (name, x, y, w, h, fill = null, children = []) => ({ op: "frame", name, x, y, w, h, fill, children });
const vector = (name, x, y, w, h, path, strokeColor, sw, dash = null) =>
  ({ op: "vector", name, x, y, w, h, path, strokeColor, sw, dash });
const ellipse = (name, x, y, w, h, fill = null, strokeColor = null, sw = 1) =>
  ({ op: "ellipse", name, x, y, w, h, fill, strokeColor, sw });

export function figmaScene() {
  const nodes = [];
  const sets = [];

  // ---- 页头 ----
  nodes.push(text("标题/02 标志组合", M, 40, 1900, 80, "02 标志组合", 64, P.ink, "Bold", "LEFT"));
  nodes.push(text("副标题", M, 120, 2000, 40, `${tokens.brand.nameZh} · ${tokens.brand.nameEn}　六种组合方式 · 十二个使用场景　1X = 8 px（本页 300% 展示）`, 22, P.muted));
  nodes.push(rect("分隔线", M, 176, 2320, 1, P.line));

  // ---- 01 图形构成 ----
  nodes.push(text("01 标题", M, 210, 1200, 50, "01　图形构成与栅格", 36, P.ink, "Bold"));
  nodes.push(text("01 说明", 1500, 226, 900, 30, "外径 4.00X · 缺口 78° · 单色", 18, P.muted, "Regular", "RIGHT"));

  const g = markGeometry();
  const box = 8 * S;                       // 192
  const gx = M + 60, gy = 300;
  const gridChildren = [];
  for (let i = 0; i <= 8; i++) {
    gridChildren.push(rect(`栅格/竖${i}`, gx + i * S, gy, 1, box, P.line));
    gridChildren.push(rect(`栅格/横${i}`, gx, gy + i * S, box, 1, P.line));
  }
  gridChildren.push(vector("图形/环", gx, gy, box, box, markPathD({ ox: 0, oy: 0, size: box }), P.ink, g.stroke * S));
  gridChildren.push(ellipse("图形/节点", gx + g.node.x * S - g.node.r * S, gy + g.node.y * S - g.node.r * S, g.node.r * 2 * S, g.node.r * 2 * S, P.ink));
  gridChildren.push(text("标注/8X 宽", gx, gy + box + 6, box, 26, "8X", 18, P.muted, "Regular", "CENTER"));
  gridChildren.push(text("标注/8X 高", gx - 56, gy + box / 2 - 13, 48, 26, "8X", 18, P.muted, "Regular", "RIGHT"));
  nodes.push(frame("01 栅格", M, 280, 520, 560, P.soft, gridChildren));
  nodes.push(text("01 结论", M + 560, 300, 1600, 200,
    "环的外径 = 3.45X + 1.1X ÷ 2 = 4.00X，因此图形外接圆半径恰为 4X；圆形裁切时四向留白天然相等，无需视觉补偿。\n缺口 78° 朝右上（-42°），节点 ⌀1.1X 落在缺口中心，代表被连接的会员。",
    22, P.ink, "Regular", "LEFT", "TOP"));

  // ---- 02 六种组合（真组件 + 变体）----
  nodes.push(text("02 标题", M, 880, 1200, 50, "02　六种组合方式", 36, P.ink, "Bold"));
  nodes.push(text("02 说明", 1400, 896, 1000, 30, "每个组件内以 X 标注间距；两个变体＝浅底／深底", 18, P.muted, "Regular", "RIGHT"));

  const caption = (c) => `${c.code}　${c.name}　｜　构成 ${c.ratio}　｜　最小 ${c.minPx} px／${c.minMm} mm`;
  combos.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cellX = M + col * 800, cellY = 950 + row * 620;
    const w = (c.width + 4) * S, h = (c.height + 4) * S;

    const variants = ["浅底", "深底"].map((bgName, k) => {
      const dark = k === 1;
      const ink = dark ? P.paper : P.ink;
      const dim = dark ? "#FFFFFF" : P.muted;
      const ch = [];
      ch.push(rect("安全空间/虚线框", 1, 1, w - 2, h - 2, null, dark ? "#5C7A7D" : P.line, 1, [6, 5]));
      const lx = 2 * S, ly = 2 * S;
      if (c.mark) {
        ch.push(vector("图形/环", lx + c.mark.x * S, ly + c.mark.y * S, 8 * S, 8 * S, markPathD({ ox: 0, oy: 0, size: 8 * S }), ink, g.stroke * S));
        ch.push(ellipse("图形/节点", lx + c.mark.x * S + g.node.x * S - g.node.r * S, ly + c.mark.y * S + g.node.y * S - g.node.r * S, g.node.r * 2 * S, g.node.r * 2 * S, ink));
      }
      for (const ln of c.lines) {
        const isEn = ln.family === "en";
        const fill = ln.role === "tagline" ? (dark ? "#CFDADC" : P.muted) : ink;
        ch.push(text(`字标/${ln.role}`, lx + ln.x * S, ly + ln.top * S, ln.width * S, ln.size * S * 1.2,
          ln.content, ln.size * S, fill, isEn ? "Bold" : "Semi Bold", ln.align === "center" ? "CENTER" : "LEFT"));
      }
      // 以 X 计的间距标注
      ch.push(text("标注/安全空间 2X", 8, 6, 120, 18, "2X 安全空间", 14, dim));
      ch.push(text("标注/总宽", 8, h - 24, w - 16, 18, `${c.width}X`, 14, dim, "Regular", "RIGHT"));
      if (c.mark) {
        ch.push(text("标注/图形 8X", lx, ly + 8 * S + 8, 8 * S, 18, "8X", 14, dim, "Regular", "CENTER"));
      }
      if (c.gapMark) {
        ch.push(text("标注/图形↔字标", lx + 8 * S, ly - 22, c.gapMark * S, 18, `${c.gapMark}X`, 14, dim, "Regular", "CENTER"));
      }
      if (c.gapZhEn) {
        const top = (c.lines[0].top + c.zhSize) * S;
        ch.push(text("标注/中文↔英文", lx + 10 * S + 4, ly + top, 60, 18, `${c.gapZhEn}X`, 14, dim));
      }
      if (c.tagline) ch.push(text("标注/标语", lx + 10 * S + 4, ly + (c.lines[1].top + 1.25) * S, 60, 18, "1X", 14, dim));
      return { name: `背景=${bgName}`, w, h, fill: dark ? P.ink : P.paper, children: ch };
    });

    sets.push({ name: `标志组合/${c.code}`, x: cellX, y: cellY, w, h, variants });
    nodes.push(text(`组合说明/${c.code}`, cellX, cellY + Math.max(h, 0) + 12, 720, 26, caption(c), 16, P.muted));
  });

  // ---- 03 场景矩阵 ----
  const tableY = 2260;
  nodes.push(text("03 标题", M, tableY, 1400, 50, "03　使用场景矩阵（12 个场景 × 首选／备选）", 36, P.ink, "Bold"));
  const cols = [
    { key: "id", label: "编号", x: M, w: 110 },
    { key: "scene", label: "场景", x: M + 110, w: 230 },
    { key: "context", label: "环境", x: M + 340, w: 330 },
    { key: "size", label: "标志尺寸", x: M + 670, w: 170 },
    { key: "primary", label: "首选", x: M + 840, w: 90 },
    { key: "secondary", label: "备选", x: M + 930, w: 90 },
    { key: "reason", label: "首选理由", x: M + 1020, w: 660 },
    { key: "altReason", label: "备选理由", x: M + 1680, w: 660 }
  ];
  const rowH = 62, headY = tableY + 70;
  const rows = [{ id: "编号", scene: "场景", context: "环境", size: "标志尺寸", primary: "首选", secondary: "备选", reason: "首选理由", altReason: "备选理由", isHead: true }, ...matrix.scenes];
  rows.forEach((r, i) => {
    const y = headY + i * rowH;
    nodes.push(rect(`表格/底色${i}`, M, y, 2340, rowH, r.isHead ? P.soft : (i % 2 ? "#FAFBFB" : P.paper)));
    nodes.push(rect(`表格/线${i}`, M, y + rowH - 1, 2340, 1, P.line));
    for (const col of cols) {
      const v = String(r[col.key] ?? "");
      nodes.push(text(`表格/${i}/${col.key}`, col.x + 8, y + 6, col.w - 12, rowH - 12, v, r.isHead ? 15 : 14, r.isHead ? P.muted : P.ink, r.isHead ? "Bold" : "Regular", col.key === "primary" || col.key === "secondary" ? "CENTER" : "LEFT"));
    }
  });

  // ---- 04 圆形裁切 ----
  const cY = headY + rows.length * rowH + 60;
  nodes.push(text("04 标题", M, cY, 1400, 50, "04　圆形裁切：四向留白均为 2X", 36, P.ink, "Bold"));
  const d = RULES.circle.diameterX * S, ms = 8 * S;
  const fx = M + 40, fy = cY + 60, fw = 520, fh = 520;
  const cx = fx + fw / 2, cyc = fy + 200;
  const cc = [];
  cc.push(ellipse("头像容器 ⌀12X", cx - d / 2, cyc - d / 2, d, d, P.soft, P.accent, 2));
  cc.push(ellipse("图形外接圆 ⌀8X", cx - ms / 2, cyc - ms / 2, ms, ms, null, P.line, 1));
  cc.push(vector("图形/环", cx - ms / 2, cyc - ms / 2, ms, ms, markPathD({ ox: 0, oy: 0, size: ms }), P.ink, g.stroke * S));
  cc.push(ellipse("图形/节点", cx - ms / 2 + g.node.x * S - g.node.r * S, cyc - ms / 2 + g.node.y * S - g.node.r * S, g.node.r * 2 * S, g.node.r * 2 * S, P.ink));
  cc.push(rect("尺寸/左 2X", cx - d / 2, cyc + d / 2 + 16, d / 2 - ms / 2, 1, P.muted));
  cc.push(rect("尺寸/右 2X", cx + ms / 2, cyc + d / 2 + 16, d / 2 - ms / 2, 1, P.muted));
  cc.push(text("标注/左 2X", cx - d / 2, cyc + d / 2 + 22, d / 2 - ms / 2, 20, "2X", 14, P.muted, "Regular", "CENTER"));
  cc.push(text("标注/右 2X", cx + ms / 2, cyc + d / 2 + 22, d / 2 - ms / 2, 20, "2X", 14, P.muted, "Regular", "CENTER"));
  cc.push(text("标注/上 2X", cx + d / 2 + 8, cyc - d / 2, 60, 20, "2X", 14, P.muted));
  cc.push(text("标注/下 2X", cx + d / 2 + 8, cyc + d / 2 - 20, 60, 20, "2X", 14, P.muted));
  cc.push(text("标注/12X", cx - d / 2, cyc - d / 2 - 34, d, 24, "12X 容器", 16, P.muted, "Regular", "CENTER"));
  cc.push(text("标注/8X", cx - ms / 2, cyc + ms / 2 + 6, ms, 20, "8X 图形", 14, P.muted, "Regular", "CENTER"));
  nodes.push(frame("04 圆形裁切", fx, fy, fw, fh, P.paper, cc));
  nodes.push(text("04 规则", fx + fw + 40, fy + 10, 1500, 320,
    "① 容器⌀12X，图形 8X，四向各留 2X（12X − 8X = 2X + 2X）；因图形外接圆半径 = 4X，四条轴线留白天然相等。\n② 96 px 头像 → X = 8 px → 四向留白 16 px；48 px 头像 → 留白 8 px，等比缩放不重算。\n③ 圆形内只允许纯图形 C；< 24 px 时可去掉节点，只留环与缺口。\n④ 照片背景须加 12% 深松遮罩，不得直接压图。",
    20, P.ink, "Regular", "LEFT", "TOP"));

  // ---- 05 误用 ----
  const mY = fy + fh + 80;
  nodes.push(text("05 标题", M, mY, 1600, 50, "05　误用示例（八条红线）", 36, P.ink, "Bold"));
  MISUSE.forEach((mi, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * 1180, y = mY + 70 + row * 170;
    nodes.push(frame(`误用/${mi.id}`, x, y, 1140, 148, P.soft, [
      text(`误用/${mi.id}/标题`, x + 20, y + 12, 1060, 32, `✕  ${mi.id}　${mi.title}`, 21, P.warn, "Bold"),
      text(`误用/${mi.id}/说明`, x + 20, y + 50, 1060, 26, mi.detail, 16, P.ink, "Regular", "LEFT", "TOP"),
      text(`误用/${mi.id}/规则`, x + 20, y + 82, 1060, 26, `规则：${mi.rule}`, 15, P.muted, "Regular", "LEFT", "TOP")
    ]));
  });

  return { page: tokens.brand.page, displayScale: 3, unitPx: 8, nodes, sets, pageWidth: 2480, pageHeight: mY + 70 + 4 * 170 + 80 };
}