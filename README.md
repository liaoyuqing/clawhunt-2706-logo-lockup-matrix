# 2706 · 会员空间平台「栖集空间 QIJI SPACE」标志规范：六种组合方式与使用场景矩阵

> 虚构品牌与虚构文案（含标语占位「标语占位」），仅用于本单交付。无客户名称、无真实个人信息。
> 所有间距以 **X = 8 px** 为单位；图形为 8X×8X 的单环 + 节点标识。

## 1. 交付内容

| 文件/目录 | 说明 |
| --- | --- |
| `logo_A_fullcolor.svg` … `logo_F_fullcolor.svg` | 六种组合的矢量文件（AC3；文件名固定为 `logo_组合代码_fullcolor.svg`） |
| `design/tokens.json` | 设计令牌：X=8px、色板、图形几何、最小尺寸与安全空间规则 |
| `design/combos.json` | 六种组合的构成比例与以 X 计的元素间距 |
| `design/matrix.json` | 12 个使用场景 × 首选／备选组合（AC2） |
| `docs/diagrams/*.svg` | 间距标注图（A–F 各一）、图形栅格图、圆形裁切图（浅底/深底）、8 条误用示例 |
| `docs/screenshots/*.png` | 2x 渲染截图：六组合、圆形裁切、栅格、规范页 7 节，以及 Figma 页面实拍 |
| `docs/checks/*.log`, `docs/checks/circle-crop-measure.json` | 实跑日志与像素实测结果（AC4 证据） |
| `spec/2706-logo-spec.pdf` | 规范页 PDF（11 页，A4 横向 841.92×594.96 pt，1,152,911 字节） |
| `board.html` | 规范页源文件（1440 宽，可直接浏览器打开） |
| `figma/` | Figma 插件：一键在 Figma 里生成「02 标志组合」页面（AC1） |
| `src/`, `tests/`, `tools/` | 生成器、断言测试、渲染与测量脚本 |

## 2. 依赖与版本（本机实测）

```
node v26.13.1
python 3.11.9
pillow 13.0.0
playwright (python) 1.x —— 渲染用 Chromium（`python -m playwright install chromium` 可补装）
git 2.54
```

```bash
python -m pip install pillow playwright
python -m playwright install chromium   # 首次
```

## 3. 运行方式与预期输出

```bash
node src/build.mjs        # 生成 6 个 logo SVG、8 个误用 SVG、board.html、figma/plugin-data.json
node figma/build.mjs      # 把数据注入插件，生成 figma/code.js
node tests/verify.mjs     # 76 条断言（命名、几何、矩阵、标注、插件数据）
python tools/render.py    # 渲染 17 个 PNG + spec/2706-logo-spec.pdf
python tools/measure_circle.py   # 像素实测圆形裁切四向留白，写 docs/checks/circle-crop-measure.json
```

预期输出（实测见 `docs/checks/*.log`）：

```
built: 6 logo svg, 8 misuse svg, board.html, figma/plugin-data.json
figma/code.js 已生成：85177 字节
PASS 76 / FAIL 0
ALL CHECKS PASSED
margins in X = 2.026/2.026/2.005/2.005 (expect 2.000)   spread = 0.50 px   PASS
```

## 4. 验收标准对照（AC × 产物 × 证据）

### AC1 · Figma 页面中存在六种组合的组件，每个组件以 X 标注元素间距

- 组件：`figma/code.js` 逐个 `createComponent()`，命名 `标志组合/A／浅底` … `标志组合/F／深底`（6 组合 × 浅底/深底 = 12 个组件；每个组件 576×288 等，按 300% 展示，1X = 24 px）。
- 每个组件内含：2X 安全空间虚线框、"2X 安全空间"、图形↔字标 2X、中文↔英文 0.5X/0.75X/1X、图形 8X、组合总宽 20X（竖版 10X×14.5X 另标）。
- 复现：Figma 桌面版 → Plugins → Development → **2706 Logo Lockup Matrix Builder** → 生成页面「02 标志组合」。
- 证据：`docs/screenshots/figma-page-02.png`（整页）、`docs/screenshots/figma-component-A.png`（组件 A 放大，可见 2X/0.5X/8X/20X 标注与 W576×H288）。

### AC2 · 使用场景矩阵 ≥10 个场景，每个场景给出首选与备选

- 数据：`design/matrix.json` 12 个场景（S01–S12），每场景含 `primary`/`secondary`/`reason`/`altReason`。
- 呈现：`board.html` 03 节表格 + Figma 页「03 使用场景矩阵（12 个场景 × 首选／备选）」。
- 证据：`docs/screenshots/02-page-s03.png`、`figma-page-02.png`；断言见 `docs/checks/tests.log`。

### AC3 · 6 个 SVG，文件名 `logo_组合代码_fullcolor.svg`

- 产物：`logo_A_fullcolor.svg`、`logo_B_fullcolor.svg`、`logo_C_fullcolor.svg`、`logo_D_fullcolor.svg`、`logo_E_fullcolor.svg`、`logo_F_fullcolor.svg`。
- 断言：文件存在、以 `<svg` 开头、含 viewBox、无 `[object Object]`/undefined、使用主色 `#0F2E33`。
- 证据：`docs/checks/tests.log` 前 42 行。

### AC4 · 圆形裁切示意：纯图形与圆边四向留白相等（截图 + 标注）

- 几何：图形外接圆半径 = 3.45X + 1.1X/2 = **4.00X**；容器 ⌀12X ⇒ 四向留白各 2X。
- 图：`docs/diagrams/circle-crop.svg`（浅底）/`circle-crop-dark.svg`（深底），标注 12X、8X、四向 2X。
- 实测：`python tools/measure_circle.py` 从 `docs/screenshots/circle-crop@2x.png` 量像素 → 容器 288×288 px、图形 191×192 px、四向留白 48.50/48.50/48.00/48.00 px = 2.026/2.026/2.005/2.005 X，**极差 0.5 px**，PASS。
- 证据：`docs/checks/circle-crop-measure.json`、`docs/checks/measure-circle.log`、`docs/screenshots/circle-crop@2x.png`。

## 5. Figma 插件复现步骤

1. Figma 桌面版（Free 计划即可）新建 Design 文件。
2. `node figma/build.mjs` 生成 `figma/code.js`。
3. Plugins → Development → Import plugin from manifest… → 选 `figma/manifest.json`。
   （自动化环境也可写入 `%APPDATA%\Figma\settings.json` 的 `localFileExtensions`，见 `tools/register-plugin.cjs`。）
4. 运行插件，等待 20–40 秒，页面「02 标志组合」生成完毕，插件弹窗回报：`顶层节点 170，组件 12`。
5. 全选后 `Shift+2` 可放大查看任一组合的 X 标注。

## 6. 设计要点

- **构型**：环 3.45X、描边 1.1X、缺口 78°（中心朝右上 -42°）、节点 ⌀1.1X 落在缺口中心，代表"被连接的会员"。
- **六种组合**：A 横版（8:10）、B 竖版、C 纯图形（1:1）、D 纯中文（10:1）、E 中英双语横版（中上英下）、F 带标语版（标语占位）。
- **最小尺寸**：数字 A/B/E/F 96 px、C 24 px、D 48 px；印刷对应 28.8/8/14.4 mm；字标最小中文 12 px、英文 6 px。
- **场景矩阵**：官网顶栏 A、工作台导航 B、启动页 B/E、小程序导航栏 C、头像 C、名片 A、信纸 D/E、空间导视 C/D、活动背景板 F、礼品物料 F 等共 12 条。
- **误用 8 条**：改比例、变形、换色、加效果、低对比、二次组合、裁切、旋转。

## 7. 可复现性

在全新 clone（`git clone` 到空目录）里依次执行 `node src/build.mjs`、`node figma/build.mjs`、`node tests/verify.mjs`、`python tools/measure_circle.py`，全部 EXIT=0，且 `git status` 只剩 `docs/manifest.json` 的 `generatedAt` 时间戳一处差异（其余文件逐字节一致）。仓库已加 `.gitattributes`（`* text=auto eol=lf`）避免换行符造成假差异。

## 8. 已知边界

- Figma 页面为"规范展示页"（300% 比例，1X = 24 px）；置入实际版面请按 1X = 8 px 缩放实例。
- Figma 文件托管在交付账号的 Drafts 中（文件名「2706 会员空间平台 · 标志组合规范」），仓库内提供可一键重建的插件源码与整页截图。
- 渲染依赖本机 Chromium；无网络环境下需预先 `python -m playwright install chromium`。