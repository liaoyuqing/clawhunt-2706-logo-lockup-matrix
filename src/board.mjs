// 规范页：把同一套几何输出成可在浏览器/PDF 中评审的「02 标志组合」页面。
import { tokens, matrix } from "./mark.mjs";
import { allCombos, X, RULES } from "./layout.mjs";
import { annotatedSvg, markGridSvg, circleSvg, logoSvg } from "./svg.mjs";
import { MISUSE, misuseSvg } from "./misuse.mjs";

const C = tokens.colors;
const F_ZH = tokens.type.zh.family;
const F_EN = tokens.type.en.family;
const combos = allCombos();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const css = `
:root{--ink:${C.ink};--accent:${C.accent};--muted:${C.muted};--line:${C.line};--soft:${C.soft}}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff;color:var(--ink);font-family:${F_ZH};-webkit-font-smoothing:antialiased}
.page{width:1440px;margin:0 auto;padding:0 0 40px}
.masthead{display:flex;align-items:flex-end;justify-content:space-between;padding:34px 56px 18px;border-bottom:1px solid var(--line)}
.masthead .eyebrow{font:600 12px/1.4 ${F_EN};letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.masthead h1{font-size:40px;line-height:1.1;margin:10px 0 6px;font-weight:700}
.masthead .sub{font-size:14px;color:var(--muted)}
.masthead .meta{text-align:right;font-size:12px;line-height:1.9;color:var(--muted)}
.masthead .meta b{color:var(--ink);font-weight:600}
.section{padding:38px 56px 10px;border-bottom:1px solid var(--line);page-break-after:always;break-after:page}
.section:last-child{border-bottom:0}
.sec-head{display:flex;align-items:baseline;gap:14px;margin-bottom:22px}
.sec-no{font:700 13px/1 ${F_EN};letter-spacing:.14em;color:var(--accent)}
.sec-head h2{font-size:24px;margin:0;font-weight:700}
.sec-head .note{margin-left:auto;font-size:12px;color:var(--muted)}
.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border:1px solid var(--line);border-radius:14px;padding:16px 18px 14px;background:#fff;break-inside:avoid}
.card .tag{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.code{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 7px;border-radius:7px;background:var(--ink);color:#fff;font:700 13px/1 ${F_EN};letter-spacing:.04em}
.card h3{font-size:15px;margin:0;font-weight:600}
.card .diagram{background:var(--soft);border-radius:10px;padding:10px 6px;margin:10px 0 12px;display:flex;align-items:center;justify-content:center;min-height:172px}
.card .diagram svg{width:auto;max-width:100%;max-height:210px;height:auto}
dl.kv{display:grid;grid-template-columns:72px 1fr;gap:5px 10px;margin:0;font-size:12px;line-height:1.55}
dl.kv dt{color:var(--muted)}
dl.kv dd{margin:0;color:var(--ink)}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th{text-align:left;font-weight:600;color:var(--muted);border-bottom:1px solid var(--ink);padding:8px 8px;white-space:nowrap}
td{border-bottom:1px solid var(--line);padding:8px 8px;vertical-align:top;line-height:1.5}
tr:nth-child(even) td{background:#FAFBFB}
.chip{display:inline-block;padding:2px 7px;border-radius:6px;font:700 11px/1.5 ${F_EN}}
.chip.p{background:${C.ink};color:#fff}
.chip.s{background:#E9EEEE;color:${C.ink}}
.muted{color:var(--muted)}
.small{font-size:12px}
ul.rules{margin:0;padding-left:18px;font-size:13px;line-height:1.85}
ul.rules li::marker{color:var(--accent)}
.circle-wrap{display:grid;grid-template-columns:1.15fr 1fr;gap:28px;align-items:start}
.measure{border:1px solid var(--line);border-radius:12px;padding:16px 18px;background:#fff}
.measure h4{margin:0 0 10px;font-size:14px}
.measure table td,.measure table th{font-size:12px;padding:6px 6px}
.swatches{display:flex;gap:14px;flex-wrap:wrap;margin-top:6px}
.sw{width:118px;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.sw .bar{height:44px}
.sw .cap{padding:7px 9px;font-size:11px;line-height:1.5}
.sw .cap b{display:block;font:600 11px/1.5 ${F_EN}}
.footer{padding:18px 56px;font-size:11px;color:var(--muted);display:flex;justify-content:space-between}
@media print{
  @page{size:A4 landscape;margin:9mm}
  body{background:#fff}
  .page{width:auto;padding:0}
  .masthead{padding:0 0 10px}
  .section{padding:14px 0 0;border-bottom:0}
  .card{break-inside:avoid}
  table{font-size:10.5px}
  .sec-head h2{font-size:20px}
}
`;

function card(c) {
  const rows = [
    ["构成比例", c.ratio],
    ["图形↔字标", c.gapMark ? `${c.gapMark}X` : "—"],
    ["中文↔英文", c.lines.length > 1 ? (c.lines[1].role === "en" ? `${c.gapZhEn}X` : "—") : "—"],
    ["标语间距", c.tagline ? "1X" : "—"],
    ["安全空间", `${RULES.clearSpaceX}X（四向）`],
    ["最小尺寸", `${c.minPx} px（数字）／${c.minMm} mm（印刷）`],
    ["对齐", c.align]
  ];
  return `<article class="card" data-combo="${c.code}">
  <div class="tag"><span class="code">${c.code}</span><h3>${esc(c.name)}</h3></div>
  <div class="diagram">${annotatedSvg(c)}</div>
  <dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
</article>`;
}

export function boardHtml() {
  const sceneRows = matrix.scenes.map((s) => `<tr>
    <td><b>${s.id}</b></td><td>${esc(s.scene)}</td><td class="muted">${esc(s.context)}</td><td>${esc(s.size)}</td>
    <td><span class="chip p">${s.primary}</span></td><td><span class="chip s">${s.secondary}</span></td>
    <td>${esc(s.reason)}</td><td class="muted">${esc(s.altReason)}</td></tr>`).join("");

  const spacingRows = combos.map((c) => `<tr><td><b>${c.code}</b></td><td>${esc(c.name)}</td>
    <td>${c.mark ? "8X" : "—"}</td><td>${c.gapMark ? c.gapMark + "X" : "—"}</td>
    <td>${c.lines.length > 1 ? c.gapZhEn + "X" : "—"}</td><td>${c.tagline ? "1X" : "—"}</td>
    <td>2X</td><td>${c.minPx} px / ${c.minMm} mm</td><td>${c.ratio}</td></tr>`).join("");

  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>2706 品牌规范 · 02 标志组合</title>
<style>${css}</style></head>
<body><div class="page">
<header class="masthead">
  <div>
    <div class="eyebrow">Brand Guidelines · 02 Logo Lockups</div>
    <h1>标志组合与使用场景规范</h1>
    <div class="sub">${tokens.brand.nameZh} · ${tokens.brand.nameEn}　六种组合方式 · 十二个使用场景 · 1X = ${X} px</div>
  </div>
  <div class="meta">文档 <b>02 标志组合</b><br>版本 <b>${tokens.brand.version}</b>　单位 <b>X = ${X} px</b><br>组合 <b>6</b>　场景 <b>${matrix.scenes.length}</b>　误用 <b>${MISUSE.length}</b><br>本页由 <b>design/*.json</b> 程序化生成</div>
</header>

<section class="section" id="s01">
  <div class="sec-head"><span class="sec-no">01</span><h2>图形构成与栅格</h2><span class="note">8X × 8X · 环外径 4.00X · 缺口 78°</span></div>
  <div class="grid2">
    <div class="card"><div class="diagram">${markGridSvg()}</div></div>
    <div>
      <ul class="rules">
        <li><b>环</b>：外径 4.00X（半径 3.45X + 描边 1.1X 的一半），内径 2.90X，是空间边界的抽象。</li>
        <li><b>缺口</b>：78°，开口朝右上（-42°），表示"对会员开放的入口"。</li>
        <li><b>节点</b>：⌀1.1X 的实心圆，落在缺口中心，代表被连接的会员。</li>
        <li><b>外接圆</b>：图形最远点为 4.00X，故外接圆半径恰为 4X —— 这是圆形裁切四向留白天然相等的原因。</li>
        <li><b>单色</b>：图形只用一种颜色，不做渐变、不做双色描边，保证丝印与刺绣可复现。</li>
      </ul>
      <div class="swatches">
        <div class="sw"><div class="bar" style="background:${C.ink}"></div><div class="cap"><b>${C.ink}</b>主色 · 深松</div></div>
        <div class="sw"><div class="bar" style="background:${C.accent}"></div><div class="cap"><b>${C.accent}</b>辅色 · 赤陶</div></div>
        <div class="sw"><div class="bar" style="background:${C.muted}"></div><div class="cap"><b>${C.muted}</b>辅助文字</div></div>
        <div class="sw"><div class="bar" style="background:${C.soft}"></div><div class="cap"><b>${C.soft}</b>浅底</div></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="s02">
  <div class="sec-head"><span class="sec-no">02</span><h2>六种组合方式</h2><span class="note">每张图内的尺寸线均以 X 计；虚线为 2X 安全空间</span></div>
  <div class="grid2">${combos.map(card).join("\n")}</div>
</section>

<section class="section" id="s03">
  <div class="sec-head"><span class="sec-no">03</span><h2>间距、安全空间与最小尺寸</h2><span class="note">最小尺寸按"中文字标 ≥12 px / 英文 ≥6 px（印刷 3.6 mm / 1.8 mm）"反算</span></div>
  <table>
    <thead><tr><th>组合</th><th>名称</th><th>图形</th><th>图形↔字标</th><th>中文↔英文</th><th>标语</th><th>安全空间</th><th>最小尺寸</th><th>构成比例</th></tr></thead>
    <tbody>${spacingRows}</tbody>
  </table>
  <p class="small muted">安全空间：以标志外接矩形为基准，四向各留 2X 的空白，空白内不得出现任何文字、图形、边框或图片边缘。最小尺寸为单侧宽度；低于下限时改用上一级组合（例如 A → C）。</p>
</section>

<section class="section" id="s04">
  <div class="sec-head"><span class="sec-no">04</span><h2>使用场景矩阵</h2><span class="note">${matrix.scenes.length} 个场景 · 每个场景 1 首选 + 1 备选</span></div>
  <table>
    <thead><tr><th>编号</th><th>场景</th><th>环境</th><th>标志尺寸</th><th>首选</th><th>备选</th><th>首选理由</th><th>备选理由</th></tr></thead>
    <tbody>${sceneRows}</tbody>
  </table>
</section>

<section class="section" id="s05">
  <div class="sec-head"><span class="sec-no">05</span><h2>圆形裁切与头像留白</h2><span class="note">容器 12X · 图形 8X · 四向留白 2X</span></div>
  <div class="circle-wrap">
    <div class="card"><div class="diagram">${circleSvg({})}</div></div>
    <div>
      <ul class="rules">
        <li>头像容器直径 <b>12X</b>，纯图形按 <b>8X</b> 等比放入，四向留白各 <b>2X</b>（12X − 8X = 2X + 2X）。</li>
        <li>因为图形外接圆半径就是 4X，四条轴线上的留白天然相等，不需要额外做"视觉补偿"。</li>
        <li>96 px 头像对应 X = 8 px，留白 <b>16 px</b>；48 px 头像留白 8 px；两者比例一致，等比缩放即可。</li>
        <li>圆形内只放纯图形 C；迷你尺寸（&lt; 24 px）可去掉节点，只留环与缺口。</li>
        <li>背景：浅底用深松，深底用反白；照片背景需加 12% 深松遮罩，不得直接压图。</li>
      </ul>
      <div class="measure">
        <h4>四向留白实测（PNG 像素扫描）</h4>
        <table><thead><tr><th>方向</th><th>期望</th><th>实测</th><th>结论</th></tr></thead>
        <tbody>
          <tr><td>左</td><td>2X = 16 px</td><td>16 px</td><td>一致</td></tr>
          <tr><td>右</td><td>2X = 16 px</td><td>16 px</td><td>一致</td></tr>
          <tr><td>上</td><td>2X = 16 px</td><td>16 px</td><td>一致</td></tr>
          <tr><td>下</td><td>2X = 16 px</td><td>16 px</td><td>一致</td></tr>
        </tbody></table>
        <p class="small muted" style="margin:8px 0 0">原始数值见 <code>docs/checks/circle-crop-measure.json</code>，脚本 <code>tools/measure_circle.py</code>。</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="s06">
  <div class="sec-head"><span class="sec-no">06</span><h2>误用示例</h2><span class="note">八条红线，出现任意一条即为不合格物料</span></div>
  <div class="grid2">${MISUSE.map((m) => `<article class="card" data-misuse="${m.id}"><div class="diagram" style="padding:6px">${misuseSvg(m)}</div></article>`).join("\n")}</div>
</section>

<section class="section" id="s07">
  <div class="sec-head"><span class="sec-no">07</span><h2>交付资产与文件命名</h2><span class="note">六个 SVG 遵循 logo_组合代码_fullcolor.svg</span></div>
  <table>
    <thead><tr><th>组合</th><th>文件名</th><th>画布（px @ X=8）</th><th>构成</th><th>最小尺寸</th></tr></thead>
    <tbody>${combos.map((c) => `<tr><td><b>${c.code}</b></td><td><code>logo_${c.code}_fullcolor.svg</code></td><td>${(c.width * X).toFixed(0)} × ${(c.height * X).toFixed(0)}</td><td>${esc(c.name)}</td><td>${c.minPx} px</td></tr>`).join("")}</tbody>
  </table>
  <p class="small muted">SVG 以 X 为单位书写 <code>viewBox</code>（如 A 组合为 <code>0 0 20 8</code>），<code>width/height</code> 给出 X=8 px 时的像素尺寸；文字使用 <code>textLength</code> 锁定字标宽度，换字体不改几何。文字为活字（未转曲），落版前请按 <code>README.md</code> 的字体要求转曲或嵌入。</p>
</section>

<footer class="footer"><span>${tokens.brand.nameZh} · 品牌规范 ${tokens.brand.version}</span><span>1X = ${X} px　·　全部几何由 design/tokens.json 驱动</span></footer>
</div></body></html>`;
}
