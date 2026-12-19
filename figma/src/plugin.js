// 2706 标志组合规范 · Figma 插件：在 Figma 里建出「02 标志组合」页（组件 + 变体 + 矩阵 + 圆形裁切 + 误用）。
// 数据由 src/figma-data.mjs 生成并注入到本文件顶部的 DATA 常量。
const DATA = __DATA__;

const hex = (h) => {
  let s = String(h == null ? "" : h).replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(s)) s = "0F2E33";
  const v = (i) => parseInt(s.slice(i, i + 2), 16) / 255;
  return { r: v(0), g: v(2), b: v(4) };
};
const solid = (h, opacity = 1) => ({ type: "SOLID", color: hex(h), opacity });

const FONT_CANDIDATES = [
  { family: "Noto Sans SC", map: { Regular: "Regular", Medium: "Medium", "Semi Bold": "Bold", Bold: "Bold" } },
  { family: "Source Han Sans SC", map: { Regular: "Regular", Medium: "Medium", "Semi Bold": "Bold", Bold: "Bold" } },
  { family: "Microsoft YaHei", map: { Regular: "Regular", Medium: "Regular", "Semi Bold": "Bold", Bold: "Bold" } },
  { family: "PingFang SC", map: { Regular: "Regular", Medium: "Medium", "Semi Bold": "Semibold", Bold: "Bold" } },
  { family: "Inter", map: { Regular: "Regular", Medium: "Medium", "Semi Bold": "Semi Bold", Bold: "Bold" } }
];
let FONT = null;
const problems = [];

async function loadFonts() {
  for (const cand of FONT_CANDIDATES) {
    const ok = {};
    for (const key of Object.keys(cand.map)) {
      const style = cand.map[key];
      if (ok[key]) continue;
      try {
        await figma.loadFontAsync({ family: cand.family, style });
        ok[key] = style;
      } catch (e) {
        /* 该字重不可用 */
      }
    }
    if (ok.Regular) {
      FONT = { family: cand.family, map: Object.assign({}, cand.map, ok), ok };
      return FONT;
    }
  }
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  FONT = { family: "Inter", map: { Regular: "Regular", Medium: "Regular", "Semi Bold": "Regular", Bold: "Regular" }, ok: { Regular: "Regular" } };
  return FONT;
}
const styleOf = (w) => (FONT && FONT.ok && FONT.ok[w] ? FONT.ok[w] : "Regular");

function createNode(n, parent, offX, offY) {
  const ox = offX || 0, oy = offY || 0;
  let node;
  if (n.op === "rect") {
    node = figma.createRectangle();
    node.resize(n.w, n.h);
    node.fills = n.fill ? [solid(n.fill)] : [];
    if (n.strokeColor) {
      node.strokes = [solid(n.strokeColor)];
      node.strokeWeight = n.sw || 1;
      try { node.strokeAlign = "INSIDE"; } catch (e) {}
      if (n.dash) {
        let dashOk = false;
        try { node.dashPattern = n.dash.slice(); dashOk = true; } catch (e) {}
        if (!dashOk) { try { node.strokeDashes = n.dash.slice(); } catch (e) {} }
      }
    }
  } else if (n.op === "ellipse") {
    node = figma.createEllipse();
    node.resize(n.w, n.h);
    node.fills = n.fill ? [solid(n.fill)] : [];
    if (n.strokeColor) {
      node.strokes = [solid(n.strokeColor)];
      node.strokeWeight = n.sw || 1;
      try { node.strokeAlign = "INSIDE"; } catch (e) {}
    }
  } else if (n.op === "vector") {
    node = figma.createVector();
    node.vectorPaths = [{ windingRule: "NONZERO", data: n.path }];
    node.fills = [];
    node.strokes = [solid(n.strokeColor)];
    node.strokeWeight = n.sw || 1;
    try { node.strokeCap = "ROUND"; node.strokeJoin = "ROUND"; } catch (e) {}
    if (n.dash) node.strokeDashes = n.dash.slice();
  } else if (n.op === "text") {
    node = figma.createText();
    node.fontName = { family: FONT.family, style: styleOf(n.weight) };
    node.characters = n.chars;
    node.fontSize = n.size;
    node.fills = [solid(n.color)];
    node.textAutoResize = "NONE";
    node.resize(Math.max(n.w, 8), Math.max(n.h, n.size * 1.2));
    node.textAlignHorizontal = n.align || "LEFT";
    node.textAlignVertical = n.vAlign === "TOP" ? "TOP" : "CENTER";
    node.lineHeight = { unit: "PIXELS", value: Math.round(n.size * 1.3) };
  } else if (n.op === "frame") {
    node = figma.createFrame();
    node.resize(n.w, n.h);
    node.fills = n.fill ? [solid(n.fill)] : [];
    node.clipsContent = false;
    (n.children || []).forEach((ch) => {
      try { createNode(ch, node, n.x, n.y); } catch (e) { problems.push(ch.name + ": " + e.message); }
    });
  } else {
    throw new Error("unknown op " + n.op);
  }
  node.name = n.name;
  parent.appendChild(node);
  node.x = n.x - ox;
  node.y = n.y - oy;
  return node;
}

async function main() {
  await loadFonts();
  const same = figma.root.children.filter((p) => p.type === "PAGE" && p.name === DATA.page);
  let page = same[0];
  if (!page) { page = figma.createPage(); page.name = DATA.page; }
  await figma.setCurrentPageAsync(page);
  same.slice(1).forEach((p) => p.remove());
  page.children.slice().forEach((c) => c.remove());
  page.backgrounds = [solid("#FFFFFF")];

  for (const n of DATA.nodes) {
    try { createNode(n, page); } catch (e) { problems.push(n.name + ": " + e.message); }
  }

  const created = [], failed = [];
  const bySet = {};
  for (const s of DATA.sets) {
    s.variants.forEach((v, vi) => {
      try {
        const c = figma.createComponent();
        c.name = String(v.name);
        c.resize(v.w, v.h);
        c.fills = v.fill ? [solid(v.fill)] : [];
        c.clipsContent = false;
        page.appendChild(c);
        (v.children || []).forEach((ch) => {
          try { createNode(ch, c, v.x, v.y); } catch (e) { problems.push(ch.name + ": " + e.message); }
        });
        c.x = s.x + vi * (v.w + 160);
        c.y = s.y;
        created.push(c);
        (bySet[s.name] = bySet[s.name] || []).push(c);
      } catch (e) {
        failed.push(s.name + " " + v.name + ": " + e.message);
      }
    });
  }
  const sets = [];
  for (const s of DATA.sets) {
    const comps = bySet[s.name] || [];
    if (!comps.length) continue;
    try {
      const set = figma.combineAsVariants(comps, page);
      set.name = s.name;
      sets.push(set);
    } catch (e) { failed.push(s.name + " 组件集: " + e.message); }
  }
  // 02 节改为两列排版：每行两个组件集，说明随对应组件集底部移动，避免浅/深变体横向重叠。
  const layout = [["A", "B"], ["C", "D"], ["E", "F"]];
  let layoutY = 950;
  for (const row of layout) {
    let rowBottom = layoutY;
    row.forEach((letter, index) => {
      const set = sets.find((item) => item.name === "标志组合/" + letter);
      if (!set) return;
      set.x = index === 0 ? 80 : 1440;
      set.y = layoutY;
      const note = page.children.find((n) => n.name === "组合说明/" + letter);
      if (note) {
        note.x = set.x;
        note.y = set.y + set.height + 16;
        rowBottom = Math.max(rowBottom, note.y + note.height);
      } else {
        rowBottom = Math.max(rowBottom, set.y + set.height);
      }
    });
    layoutY = rowBottom + 24;
  }

  const variantCount = created.filter((c) => c.parent && c.parent.type === "COMPONENT_SET").length;
  const msg = "页面「" + DATA.page + "」：顶层节点 " + page.children.length + "，组件集 " + sets.length + "/" + DATA.sets.length + "（变体 " + variantCount + "）" +
    (problems.length ? "；节点问题 " + problems.length + " 例：" + problems.slice(0, 6).join(" | ") : "") +
    (failed.length ? "；组件问题：" + failed.join(" | ") : "");
  figma.viewport.scrollAndZoomIntoView([page.children[0] || page]);
  figma.showUI('<div style="font:12px/1.6 monospace;padding:12px;white-space:pre-wrap;color:#0F2E33">' + msg.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])) + "</div>", { width: 760, height: 260 });
}

main().catch((e) => {
  const msg = (e && e.stack ? e.stack : String(e)) + "\n\nPROBLEMS: " + problems.join(" | ");
  try {
    figma.showUI('<div style="font:11px/1.5 monospace;padding:12px;white-space:pre-wrap;color:#B4432F">' + msg.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])) + "</div>", { width: 760, height: 320 });
  } catch (e2) {}
});