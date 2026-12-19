// 2706 标志组合规范 · Figma 插件：在 Figma 里建出「02 标志组合」页（组件 + 变体 + 矩阵 + 圆形裁切 + 误用）。
// 数据由 src/figma-data.mjs 生成并注入到本文件顶部的 DATA 常量。
const DATA = {
 "page": "02 标志组合",
 "displayScale": 3,
 "unitPx": 8,
 "nodes": [
  {
   "op": "text",
   "name": "标题/02 标志组合",
   "x": 80,
   "y": 40,
   "w": 1900,
   "h": 80,
   "chars": "02 标志组合",
   "size": 64,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "副标题",
   "x": 80,
   "y": 120,
   "w": 2000,
   "h": 40,
   "chars": "栖集空间 · QIJI SPACE　六种组合方式 · 十二个使用场景　1X = 8 px（本页 300% 展示）",
   "size": 22,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "分隔线",
   "x": 80,
   "y": 176,
   "w": 2320,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "01 标题",
   "x": 80,
   "y": 210,
   "w": 1200,
   "h": 50,
   "chars": "01　图形构成与栅格",
   "size": 36,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "01 说明",
   "x": 1500,
   "y": 226,
   "w": 900,
   "h": 30,
   "chars": "外径 4.00X · 缺口 78° · 单色",
   "size": 18,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "RIGHT",
   "vAlign": "CENTER"
  },
  {
   "op": "frame",
   "name": "01 栅格",
   "x": 80,
   "y": 280,
   "w": 520,
   "h": 560,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "rect",
     "name": "栅格/竖0",
     "x": 140,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横0",
     "x": 140,
     "y": 300,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖1",
     "x": 164,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横1",
     "x": 140,
     "y": 324,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖2",
     "x": 188,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横2",
     "x": 140,
     "y": 348,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖3",
     "x": 212,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横3",
     "x": 140,
     "y": 372,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖4",
     "x": 236,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横4",
     "x": 140,
     "y": 396,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖5",
     "x": 260,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横5",
     "x": 140,
     "y": 420,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖6",
     "x": 284,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横6",
     "x": 140,
     "y": 444,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖7",
     "x": 308,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横7",
     "x": 140,
     "y": 468,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/竖8",
     "x": 332,
     "y": 300,
     "w": 1,
     "h": 192,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "栅格/横8",
     "x": 140,
     "y": 492,
     "w": 192,
     "h": 1,
     "fill": "#C9D3D4",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "vector",
     "name": "图形/环",
     "x": 140,
     "y": 300,
     "w": 192,
     "h": 192,
     "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
     "strokeColor": "#0F2E33",
     "sw": 26.400000000000002,
     "dash": null
    },
    {
     "op": "ellipse",
     "name": "图形/节点",
     "x": 284.336,
     "y": 327.384,
     "w": 26.400000000000002,
     "h": 26.400000000000002,
     "fill": "#0F2E33",
     "strokeColor": null,
     "sw": 1
    },
    {
     "op": "text",
     "name": "标注/8X 宽",
     "x": 140,
     "y": 498,
     "w": 192,
     "h": 26,
     "chars": "8X",
     "size": 18,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "CENTER",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/8X 高",
     "x": 84,
     "y": 383,
     "w": 48,
     "h": 26,
     "chars": "8X",
     "size": 18,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "RIGHT",
     "vAlign": "CENTER"
    }
   ]
  },
  {
   "op": "text",
   "name": "01 结论",
   "x": 640,
   "y": 300,
   "w": 1600,
   "h": 200,
   "chars": "环的外径 = 3.45X + 1.1X ÷ 2 = 4.00X，因此图形外接圆半径恰为 4X；圆形裁切时四向留白天然相等，无需视觉补偿。\n缺口 78° 朝右上（-42°），节点 ⌀1.1X 落在缺口中心，代表被连接的会员。",
   "size": 22,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "TOP"
  },
  {
   "op": "text",
   "name": "02 标题",
   "x": 80,
   "y": 880,
   "w": 1200,
   "h": 50,
   "chars": "02　六种组合方式",
   "size": 36,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "02 说明",
   "x": 1400,
   "y": 896,
   "w": 1000,
   "h": 30,
   "chars": "每个组件内以 X 标注间距；两个变体＝浅底／深底",
   "size": 18,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "RIGHT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/A",
   "x": 80,
   "y": 1250,
   "w": 720,
   "h": 26,
   "chars": "A　横版（图形在左，中英文字标在右）　｜　构成 8 : 10　｜　最小 96 px／28.8 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/B",
   "x": 880,
   "y": 1406,
   "w": 720,
   "h": 26,
   "chars": "B　竖版（图形在上，字标居中在下）　｜　构成 8 : 10　｜　最小 48 px／14.4 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/C",
   "x": 1680,
   "y": 1250,
   "w": 720,
   "h": 26,
   "chars": "C　纯图形　｜　构成 1 : 1（单图形）　｜　最小 24 px／8 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/D",
   "x": 80,
   "y": 1738,
   "w": 720,
   "h": 26,
   "chars": "D　纯中文字标　｜　构成 10 : 1（单字标）　｜　最小 48 px／14.4 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/E",
   "x": 880,
   "y": 1870,
   "w": 720,
   "h": 26,
   "chars": "E　中英双语横版（中文在上、英文在下）　｜　构成 8 : 10　｜　最小 96 px／28.8 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "组合说明/F",
   "x": 1680,
   "y": 1870,
   "w": 720,
   "h": 26,
   "chars": "F　带标语版（标语用占位文字「标语占位」）　｜　构成 8 : 10　｜　最小 96 px／28.8 mm",
   "size": 16,
   "color": "#5B6B6F",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "03 标题",
   "x": 80,
   "y": 2260,
   "w": 1400,
   "h": 50,
   "chars": "03　使用场景矩阵（12 个场景 × 首选／备选）",
   "size": 36,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色0",
   "x": 80,
   "y": 2330,
   "w": 2340,
   "h": 62,
   "fill": "#F3F6F5",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线0",
   "x": 80,
   "y": 2391,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/0/id",
   "x": 88,
   "y": 2336,
   "w": 98,
   "h": 50,
   "chars": "编号",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/scene",
   "x": 198,
   "y": 2336,
   "w": 218,
   "h": 50,
   "chars": "场景",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/context",
   "x": 428,
   "y": 2336,
   "w": 318,
   "h": 50,
   "chars": "环境",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/size",
   "x": 758,
   "y": 2336,
   "w": 158,
   "h": 50,
   "chars": "标志尺寸",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/primary",
   "x": 928,
   "y": 2336,
   "w": 78,
   "h": 50,
   "chars": "首选",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/secondary",
   "x": 1018,
   "y": 2336,
   "w": 78,
   "h": 50,
   "chars": "备选",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/reason",
   "x": 1108,
   "y": 2336,
   "w": 648,
   "h": 50,
   "chars": "首选理由",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/0/altReason",
   "x": 1768,
   "y": 2336,
   "w": 648,
   "h": 50,
   "chars": "备选理由",
   "size": 15,
   "color": "#5B6B6F",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色1",
   "x": 80,
   "y": 2392,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线1",
   "x": 80,
   "y": 2453,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/1/id",
   "x": 88,
   "y": 2398,
   "w": 98,
   "h": 50,
   "chars": "S01",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/scene",
   "x": 198,
   "y": 2398,
   "w": 218,
   "h": 50,
   "chars": "官网顶栏",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/context",
   "x": 428,
   "y": 2398,
   "w": 318,
   "h": 50,
   "chars": "桌面 Web，浅底，导航行高 64 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/size",
   "x": 758,
   "y": 2398,
   "w": 158,
   "h": 50,
   "chars": "标志高 32–40 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/primary",
   "x": 928,
   "y": 2398,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/secondary",
   "x": 1018,
   "y": 2398,
   "w": 78,
   "h": 50,
   "chars": "E",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/reason",
   "x": 1108,
   "y": 2398,
   "w": 648,
   "h": 50,
   "chars": "顶栏横向空间充裕，A 的 8:10 构图中文字标与导航同基线，最省高度",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/1/altReason",
   "x": 1768,
   "y": 2398,
   "w": 648,
   "h": 50,
   "chars": "双语站点需要英文与中文同等权重时换 E",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色2",
   "x": 80,
   "y": 2454,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线2",
   "x": 80,
   "y": 2515,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/2/id",
   "x": 88,
   "y": 2460,
   "w": 98,
   "h": 50,
   "chars": "S02",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/scene",
   "x": 198,
   "y": 2460,
   "w": 218,
   "h": 50,
   "chars": "工作台导航（展开）",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/context",
   "x": 428,
   "y": 2460,
   "w": 318,
   "h": 50,
   "chars": "左侧栏 240 px，浅底",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/size",
   "x": 758,
   "y": 2460,
   "w": 158,
   "h": 50,
   "chars": "标志高 28 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/primary",
   "x": 928,
   "y": 2460,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/secondary",
   "x": 1018,
   "y": 2460,
   "w": 78,
   "h": 50,
   "chars": "D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/reason",
   "x": 1108,
   "y": 2460,
   "w": 648,
   "h": 50,
   "chars": "240 px 侧栏恰好容纳 A 的 20X 宽，横向版与菜单左对齐",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/2/altReason",
   "x": 1768,
   "y": 2460,
   "w": 648,
   "h": 50,
   "chars": "侧栏收窄到 200 px 以下或纯单色印刷时用 D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色3",
   "x": 80,
   "y": 2516,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线3",
   "x": 80,
   "y": 2577,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/3/id",
   "x": 88,
   "y": 2522,
   "w": 98,
   "h": 50,
   "chars": "S03",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/scene",
   "x": 198,
   "y": 2522,
   "w": 218,
   "h": 50,
   "chars": "工作台导航（折叠）",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/context",
   "x": 428,
   "y": 2522,
   "w": 318,
   "h": 50,
   "chars": "图标态侧栏 64 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/size",
   "x": 758,
   "y": 2522,
   "w": 158,
   "h": 50,
   "chars": "32×32 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/primary",
   "x": 928,
   "y": 2522,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/secondary",
   "x": 1018,
   "y": 2522,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/reason",
   "x": 1108,
   "y": 2522,
   "w": 648,
   "h": 50,
   "chars": "折叠态只有 64 px 宽，纯图形不压缩字标，识别率最高",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/3/altReason",
   "x": 1768,
   "y": 2522,
   "w": 648,
   "h": 50,
   "chars": "悬停浮层或展开动画的起始帧可用 A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色4",
   "x": 80,
   "y": 2578,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线4",
   "x": 80,
   "y": 2639,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/4/id",
   "x": 88,
   "y": 2584,
   "w": 98,
   "h": 50,
   "chars": "S04",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/scene",
   "x": 198,
   "y": 2584,
   "w": 218,
   "h": 50,
   "chars": "小程序启动页",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/context",
   "x": 428,
   "y": 2584,
   "w": 318,
   "h": 50,
   "chars": "375×667 竖屏，品牌深底",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/size",
   "x": 758,
   "y": 2584,
   "w": 158,
   "h": 50,
   "chars": "宽 96 px（12X）",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/primary",
   "x": 928,
   "y": 2584,
   "w": 78,
   "h": 50,
   "chars": "B",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/secondary",
   "x": 1018,
   "y": 2584,
   "w": 78,
   "h": 50,
   "chars": "F",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/reason",
   "x": 1108,
   "y": 2584,
   "w": 648,
   "h": 50,
   "chars": "启动页竖向构图，B 的中轴线与页面中心线重合",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/4/altReason",
   "x": 1768,
   "y": 2584,
   "w": 648,
   "h": 50,
   "chars": "带活动主题时用 F，标语位替换为当期主题",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色5",
   "x": 80,
   "y": 2640,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线5",
   "x": 80,
   "y": 2701,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/5/id",
   "x": 88,
   "y": 2646,
   "w": 98,
   "h": 50,
   "chars": "S05",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/scene",
   "x": 198,
   "y": 2646,
   "w": 218,
   "h": 50,
   "chars": "小程序导航栏",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/context",
   "x": 428,
   "y": 2646,
   "w": 318,
   "h": 50,
   "chars": "微信导航栏 44 px，白底",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/size",
   "x": 758,
   "y": 2646,
   "w": 158,
   "h": 50,
   "chars": "标志高 24 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/primary",
   "x": 928,
   "y": 2646,
   "w": 78,
   "h": 50,
   "chars": "D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/secondary",
   "x": 1018,
   "y": 2646,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/reason",
   "x": 1108,
   "y": 2646,
   "w": 648,
   "h": 50,
   "chars": "导航栏高度受限，D 的中文字标在 24 px 高时仍可读",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/5/altReason",
   "x": 1768,
   "y": 2646,
   "w": 648,
   "h": 50,
   "chars": "导航栏需要与其它图标同构时退到 C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色6",
   "x": 80,
   "y": 2702,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线6",
   "x": 80,
   "y": 2763,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/6/id",
   "x": 88,
   "y": 2708,
   "w": 98,
   "h": 50,
   "chars": "S06",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/scene",
   "x": 198,
   "y": 2708,
   "w": 218,
   "h": 50,
   "chars": "社交账号与小程序头像（圆形裁切）",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/context",
   "x": 428,
   "y": 2708,
   "w": 318,
   "h": 50,
   "chars": "圆形 96 px 容器，浅底或深底",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/size",
   "x": 758,
   "y": 2708,
   "w": 158,
   "h": 50,
   "chars": "直径 96 px（12X）",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/primary",
   "x": 928,
   "y": 2708,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/secondary",
   "x": 1018,
   "y": 2708,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/reason",
   "x": 1108,
   "y": 2708,
   "w": 648,
   "h": 50,
   "chars": "圆形裁切只允许纯图形，字标会被圆边切掉；C 的圆形轮廓在裁切后不失真",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/6/altReason",
   "x": 1768,
   "y": 2708,
   "w": 648,
   "h": 50,
   "chars": "深色列表页用反白 C，同一几何、只换底色",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色7",
   "x": 80,
   "y": 2764,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线7",
   "x": 80,
   "y": 2825,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/7/id",
   "x": 88,
   "y": 2770,
   "w": 98,
   "h": 50,
   "chars": "S07",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/scene",
   "x": 198,
   "y": 2770,
   "w": 218,
   "h": 50,
   "chars": "名片",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/context",
   "x": 428,
   "y": 2770,
   "w": 318,
   "h": 50,
   "chars": "90×54 mm 纸品，300 g",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/size",
   "x": 758,
   "y": 2770,
   "w": 158,
   "h": 50,
   "chars": "宽 28 mm",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/primary",
   "x": 928,
   "y": 2770,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/secondary",
   "x": 1018,
   "y": 2770,
   "w": 78,
   "h": 50,
   "chars": "D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/reason",
   "x": 1108,
   "y": 2770,
   "w": 648,
   "h": 50,
   "chars": "名片横向信息结构，A 与姓名、职务区左对齐形成一条视觉轴",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/7/altReason",
   "x": 1768,
   "y": 2770,
   "w": 648,
   "h": 50,
   "chars": "单色烫印或极简版面只保留 D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色8",
   "x": 80,
   "y": 2826,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线8",
   "x": 80,
   "y": 2887,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/8/id",
   "x": 88,
   "y": 2832,
   "w": 98,
   "h": 50,
   "chars": "S08",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/scene",
   "x": 198,
   "y": 2832,
   "w": 218,
   "h": 50,
   "chars": "信纸",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/context",
   "x": 428,
   "y": 2832,
   "w": 318,
   "h": 50,
   "chars": "A4 100 g 纸，页脚",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/size",
   "x": 758,
   "y": 2832,
   "w": 158,
   "h": 50,
   "chars": "宽 24 mm",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/primary",
   "x": 928,
   "y": 2832,
   "w": 78,
   "h": 50,
   "chars": "D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/secondary",
   "x": 1018,
   "y": 2832,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/reason",
   "x": 1108,
   "y": 2832,
   "w": 648,
   "h": 50,
   "chars": "页脚空间窄且常为单色印刷，D 无图形、最稳",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/8/altReason",
   "x": 1768,
   "y": 2832,
   "w": 648,
   "h": 50,
   "chars": "彩色页眉用 A，与正文左边界对齐",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色9",
   "x": 80,
   "y": 2888,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线9",
   "x": 80,
   "y": 2949,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/9/id",
   "x": 88,
   "y": 2894,
   "w": 98,
   "h": 50,
   "chars": "S09",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/scene",
   "x": 198,
   "y": 2894,
   "w": 218,
   "h": 50,
   "chars": "空间导视",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/context",
   "x": 428,
   "y": 2894,
   "w": 318,
   "h": 50,
   "chars": "亚克力字牌，观看距离 3–5 m",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/size",
   "x": 758,
   "y": 2894,
   "w": 158,
   "h": 50,
   "chars": "宽 ≥ 60 mm",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/primary",
   "x": 928,
   "y": 2894,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/secondary",
   "x": 1018,
   "y": 2894,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/reason",
   "x": 1108,
   "y": 2894,
   "w": 648,
   "h": 50,
   "chars": "远距离以图形轮廓识别，C 的圆形在 5 m 外仍可辨",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/9/altReason",
   "x": 1768,
   "y": 2894,
   "w": 648,
   "h": 50,
   "chars": "入口主牌需要完整名称时用 A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色10",
   "x": 80,
   "y": 2950,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线10",
   "x": 80,
   "y": 3011,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/10/id",
   "x": 88,
   "y": 2956,
   "w": 98,
   "h": 50,
   "chars": "S10",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/scene",
   "x": 198,
   "y": 2956,
   "w": 218,
   "h": 50,
   "chars": "活动背景板",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/context",
   "x": 428,
   "y": 2956,
   "w": 318,
   "h": 50,
   "chars": "6×3 m 喷绘，观看距离 5 m+",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/size",
   "x": 758,
   "y": 2956,
   "w": 158,
   "h": 50,
   "chars": "宽 ≥ 800 mm",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/primary",
   "x": 928,
   "y": 2956,
   "w": 78,
   "h": 50,
   "chars": "F",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/secondary",
   "x": 1018,
   "y": 2956,
   "w": 78,
   "h": 50,
   "chars": "B",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/reason",
   "x": 1108,
   "y": 2956,
   "w": 648,
   "h": 50,
   "chars": "背景板要承载活动主题，F 自带标语位",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/10/altReason",
   "x": 1768,
   "y": 2956,
   "w": 648,
   "h": 50,
   "chars": "竖版易拉宝用 B，居中构图更稳",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色11",
   "x": 80,
   "y": 3012,
   "w": 2340,
   "h": 62,
   "fill": "#FAFBFB",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线11",
   "x": 80,
   "y": 3073,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/11/id",
   "x": 88,
   "y": 3018,
   "w": 98,
   "h": 50,
   "chars": "S11",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/scene",
   "x": 198,
   "y": 3018,
   "w": 218,
   "h": 50,
   "chars": "礼品物料",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/context",
   "x": 428,
   "y": 3018,
   "w": 318,
   "h": 50,
   "chars": "马克杯 / 帆布袋曲面印刷",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/size",
   "x": 758,
   "y": 3018,
   "w": 158,
   "h": 50,
   "chars": "宽 20–30 mm",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/primary",
   "x": 928,
   "y": 3018,
   "w": 78,
   "h": 50,
   "chars": "C",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/secondary",
   "x": 1018,
   "y": 3018,
   "w": 78,
   "h": 50,
   "chars": "E",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/reason",
   "x": 1108,
   "y": 3018,
   "w": 648,
   "h": 50,
   "chars": "曲面印刷套色容错低，C 的圆形轮廓不依赖直线对齐",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/11/altReason",
   "x": 1768,
   "y": 3018,
   "w": 648,
   "h": 50,
   "chars": "礼盒平面正面可用 E 承载中英双语",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "rect",
   "name": "表格/底色12",
   "x": 80,
   "y": 3074,
   "w": 2340,
   "h": 62,
   "fill": "#FFFFFF",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "rect",
   "name": "表格/线12",
   "x": 80,
   "y": 3135,
   "w": 2340,
   "h": 1,
   "fill": "#C9D3D4",
   "strokeColor": null,
   "sw": 1,
   "dash": null
  },
  {
   "op": "text",
   "name": "表格/12/id",
   "x": 88,
   "y": 3080,
   "w": 98,
   "h": 50,
   "chars": "S12",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/scene",
   "x": 198,
   "y": 3080,
   "w": 218,
   "h": 50,
   "chars": "邮件签名 / 文档页眉",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/context",
   "x": 428,
   "y": 3080,
   "w": 318,
   "h": 50,
   "chars": "邮件 600 px 宽，白底",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/size",
   "x": 758,
   "y": 3080,
   "w": 158,
   "h": 50,
   "chars": "宽 160 px",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/primary",
   "x": 928,
   "y": 3080,
   "w": 78,
   "h": 50,
   "chars": "A",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/secondary",
   "x": 1018,
   "y": 3080,
   "w": 78,
   "h": 50,
   "chars": "D",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "CENTER",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/reason",
   "x": 1108,
   "y": 3080,
   "w": 648,
   "h": 50,
   "chars": "邮件正文窄且多为浅底，A 在 160 px 内仍可读",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "表格/12/altReason",
   "x": 1768,
   "y": 3080,
   "w": 648,
   "h": 50,
   "chars": "纯文本签名无法嵌图时用 D 的文字排版",
   "size": 14,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "text",
   "name": "04 标题",
   "x": 80,
   "y": 3196,
   "w": 1400,
   "h": 50,
   "chars": "04　圆形裁切：四向留白均为 2X",
   "size": 36,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "frame",
   "name": "04 圆形裁切",
   "x": 120,
   "y": 3256,
   "w": 520,
   "h": 520,
   "fill": "#FFFFFF",
   "children": [
    {
     "op": "ellipse",
     "name": "头像容器 ⌀12X",
     "x": 236,
     "y": 3312,
     "w": 288,
     "h": 288,
     "fill": "#F3F6F5",
     "strokeColor": "#C9764A",
     "sw": 2
    },
    {
     "op": "ellipse",
     "name": "图形外接圆 ⌀8X",
     "x": 284,
     "y": 3360,
     "w": 192,
     "h": 192,
     "fill": null,
     "strokeColor": "#C9D3D4",
     "sw": 1
    },
    {
     "op": "vector",
     "name": "图形/环",
     "x": 284,
     "y": 3360,
     "w": 192,
     "h": 192,
     "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
     "strokeColor": "#0F2E33",
     "sw": 26.400000000000002,
     "dash": null
    },
    {
     "op": "ellipse",
     "name": "图形/节点",
     "x": 428.336,
     "y": 3387.384,
     "w": 26.400000000000002,
     "h": 26.400000000000002,
     "fill": "#0F2E33",
     "strokeColor": null,
     "sw": 1
    },
    {
     "op": "rect",
     "name": "尺寸/左 2X",
     "x": 236,
     "y": 3616,
     "w": 48,
     "h": 1,
     "fill": "#5B6B6F",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "rect",
     "name": "尺寸/右 2X",
     "x": 476,
     "y": 3616,
     "w": 48,
     "h": 1,
     "fill": "#5B6B6F",
     "strokeColor": null,
     "sw": 1,
     "dash": null
    },
    {
     "op": "text",
     "name": "标注/左 2X",
     "x": 236,
     "y": 3622,
     "w": 48,
     "h": 20,
     "chars": "2X",
     "size": 14,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "CENTER",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/右 2X",
     "x": 476,
     "y": 3622,
     "w": 48,
     "h": 20,
     "chars": "2X",
     "size": 14,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "CENTER",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/上 2X",
     "x": 532,
     "y": 3312,
     "w": 60,
     "h": 20,
     "chars": "2X",
     "size": 14,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/下 2X",
     "x": 532,
     "y": 3580,
     "w": 60,
     "h": 20,
     "chars": "2X",
     "size": 14,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/12X",
     "x": 236,
     "y": 3278,
     "w": 288,
     "h": 24,
     "chars": "12X 容器",
     "size": 16,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "CENTER",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "标注/8X",
     "x": 284,
     "y": 3558,
     "w": 192,
     "h": 20,
     "chars": "8X 图形",
     "size": 14,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "CENTER",
     "vAlign": "CENTER"
    }
   ]
  },
  {
   "op": "text",
   "name": "04 规则",
   "x": 680,
   "y": 3266,
   "w": 1500,
   "h": 320,
   "chars": "① 容器⌀12X，图形 8X，四向各留 2X（12X − 8X = 2X + 2X）；因图形外接圆半径 = 4X，四条轴线留白天然相等。\n② 96 px 头像 → X = 8 px → 四向留白 16 px；48 px 头像 → 留白 8 px，等比缩放不重算。\n③ 圆形内只允许纯图形 C；< 24 px 时可去掉节点，只留环与缺口。\n④ 照片背景须加 12% 深松遮罩，不得直接压图。",
   "size": 20,
   "color": "#0F2E33",
   "weight": "Regular",
   "align": "LEFT",
   "vAlign": "TOP"
  },
  {
   "op": "text",
   "name": "05 标题",
   "x": 80,
   "y": 3856,
   "w": 1600,
   "h": 50,
   "chars": "05　误用示例（八条红线）",
   "size": 36,
   "color": "#0F2E33",
   "weight": "Bold",
   "align": "LEFT",
   "vAlign": "CENTER"
  },
  {
   "op": "frame",
   "name": "误用/M01",
   "x": 80,
   "y": 3926,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M01/标题",
     "x": 100,
     "y": 3938,
     "w": 1060,
     "h": 32,
     "chars": "✕  M01　拉伸变形",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M01/说明",
     "x": 100,
     "y": 3976,
     "w": 1060,
     "h": 26,
     "chars": "图形与字标横向拉伸 40%",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M01/规则",
     "x": 100,
     "y": 4008,
     "w": 1060,
     "h": 26,
     "chars": "规则：禁止非等比缩放",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M02",
   "x": 1260,
   "y": 3926,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M02/标题",
     "x": 1280,
     "y": 3938,
     "w": 1060,
     "h": 32,
     "chars": "✕  M02　旋转",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M02/说明",
     "x": 1280,
     "y": 3976,
     "w": 1060,
     "h": 26,
     "chars": "整体旋转 12°",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M02/规则",
     "x": 1280,
     "y": 4008,
     "w": 1060,
     "h": 26,
     "chars": "规则：标志只能水平放置",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M03",
   "x": 80,
   "y": 4096,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M03/标题",
     "x": 100,
     "y": 4108,
     "w": 1060,
     "h": 32,
     "chars": "✕  M03　改用非品牌色",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M03/说明",
     "x": 100,
     "y": 4146,
     "w": 1060,
     "h": 26,
     "chars": "主色改为紫 #7A6FF0、辅色改为荧光绿",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M03/规则",
     "x": 100,
     "y": 4178,
     "w": 1060,
     "h": 26,
     "chars": "规则：只用规范色板",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M04",
   "x": 1260,
   "y": 4096,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M04/标题",
     "x": 1280,
     "y": 4108,
     "w": 1060,
     "h": 32,
     "chars": "✕  M04　低对比背景",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M04/说明",
     "x": 1280,
     "y": 4146,
     "w": 1060,
     "h": 26,
     "chars": "深松主色压在米灰 #D9D2C3 上（≈2.1:1）",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M04/规则",
     "x": 1280,
     "y": 4178,
     "w": 1060,
     "h": 26,
     "chars": "规则：背景与标志对比度 ≥ 4.5:1",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M05",
   "x": 80,
   "y": 4266,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M05/标题",
     "x": 100,
     "y": 4278,
     "w": 1060,
     "h": 32,
     "chars": "✕  M05　加描边、投影、发光",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M05/说明",
     "x": 100,
     "y": 4316,
     "w": 1060,
     "h": 26,
     "chars": "描边 0.18X + 投影 0.4X",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M05/规则",
     "x": 100,
     "y": 4348,
     "w": 1060,
     "h": 26,
     "chars": "规则：不加任何图层样式",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M06",
   "x": 1260,
   "y": 4266,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M06/标题",
     "x": 1280,
     "y": 4278,
     "w": 1060,
     "h": 32,
     "chars": "✕  M06　安全空间不足",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M06/说明",
     "x": 1280,
     "y": 4316,
     "w": 1060,
     "h": 26,
     "chars": "只留 1X，标志贴边",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M06/规则",
     "x": 1280,
     "y": 4348,
     "w": 1060,
     "h": 26,
     "chars": "规则：四向至少留 2X",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M07",
   "x": 80,
   "y": 4436,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M07/标题",
     "x": 100,
     "y": 4448,
     "w": 1060,
     "h": 32,
     "chars": "✕  M07　小于最小尺寸",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M07/说明",
     "x": 100,
     "y": 4486,
     "w": 1060,
     "h": 26,
     "chars": "A 组合压到 40 px 宽（下限 96 px）",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M07/规则",
     "x": 100,
     "y": 4518,
     "w": 1060,
     "h": 26,
     "chars": "规则：不小于各组合最小尺寸",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  },
  {
   "op": "frame",
   "name": "误用/M08",
   "x": 1260,
   "y": 4436,
   "w": 1140,
   "h": 148,
   "fill": "#F3F6F5",
   "children": [
    {
     "op": "text",
     "name": "误用/M08/标题",
     "x": 1280,
     "y": 4448,
     "w": 1060,
     "h": 32,
     "chars": "✕  M08　拆分重组",
     "size": 21,
     "color": "#B4432F",
     "weight": "Bold",
     "align": "LEFT",
     "vAlign": "CENTER"
    },
    {
     "op": "text",
     "name": "误用/M08/说明",
     "x": 1280,
     "y": 4486,
     "w": 1060,
     "h": 26,
     "chars": "图形 8X + 字标另起、间距 4X",
     "size": 16,
     "color": "#0F2E33",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    },
    {
     "op": "text",
     "name": "误用/M08/规则",
     "x": 1280,
     "y": 4518,
     "w": 1060,
     "h": 26,
     "chars": "规则：不重排图形与字标",
     "size": 15,
     "color": "#5B6B6F",
     "weight": "Regular",
     "align": "LEFT",
     "vAlign": "TOP"
    }
   ]
  }
 ],
 "sets": [
  {
   "name": "标志组合/A",
   "x": 80,
   "y": 950,
   "w": 576,
   "h": 288,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 576,
     "h": 288,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#0F2E33",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#0F2E33",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 93,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#0F2E33",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 165,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#0F2E33",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 153,
       "w": 60,
       "h": 18,
       "chars": "0.5X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 576,
     "h": 288,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#FFFFFF",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#FFFFFF",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 93,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#FFFFFF",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 165,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#FFFFFF",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 153,
       "w": 60,
       "h": 18,
       "chars": "0.5X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  },
  {
   "name": "标志组合/B",
   "x": 880,
   "y": 950,
   "w": 336,
   "h": 444,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 336,
     "h": 444,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 334,
       "h": 442,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 72,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#0F2E33",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 216.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#0F2E33",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 168,
       "y": 288,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#0F2E33",
       "weight": "Semi Bold",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 168,
       "y": 366,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#0F2E33",
       "weight": "Bold",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 420,
       "w": 320,
       "h": 18,
       "chars": "10X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 348,
       "w": 60,
       "h": 18,
       "chars": "0.75X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 336,
     "h": 444,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 334,
       "h": 442,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 72,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#FFFFFF",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 216.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#FFFFFF",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 168,
       "y": 288,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#FFFFFF",
       "weight": "Semi Bold",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 168,
       "y": 366,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#FFFFFF",
       "weight": "Bold",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 420,
       "w": 320,
       "h": 18,
       "chars": "10X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 348,
       "w": 60,
       "h": 18,
       "chars": "0.75X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  },
  {
   "name": "标志组合/C",
   "x": 1680,
   "y": 950,
   "w": 288,
   "h": 288,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 288,
     "h": 288,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 286,
       "h": 286,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#0F2E33",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#0F2E33",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 272,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 288,
     "h": 288,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 286,
       "h": 286,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#FFFFFF",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#FFFFFF",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 272,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  },
  {
   "name": "标志组合/D",
   "x": 80,
   "y": 1570,
   "w": 336,
   "h": 156,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 336,
     "h": 156,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 334,
       "h": 154,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 48,
       "y": 48,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#0F2E33",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 132,
       "w": 320,
       "h": 18,
       "chars": "10X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 336,
     "h": 156,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 334,
       "h": 154,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 48,
       "y": 48,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#FFFFFF",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 132,
       "w": 320,
       "h": 18,
       "chars": "10X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  },
  {
   "name": "标志组合/E",
   "x": 880,
   "y": 1570,
   "w": 576,
   "h": 288,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 576,
     "h": 288,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#0F2E33",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#0F2E33",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 84,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#0F2E33",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 168,
       "w": 240,
       "h": 43.199999999999996,
       "chars": "QIJI SPACE",
       "size": 36,
       "color": "#0F2E33",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 144,
       "w": 60,
       "h": 18,
       "chars": "1X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 576,
     "h": 288,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#FFFFFF",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#FFFFFF",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 84,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#FFFFFF",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 168,
       "w": 240,
       "h": 43.199999999999996,
       "chars": "QIJI SPACE",
       "size": 36,
       "color": "#FFFFFF",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 144,
       "w": 60,
       "h": 18,
       "chars": "1X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  },
  {
   "name": "标志组合/F",
   "x": 1680,
   "y": 1570,
   "w": 576,
   "h": 288,
   "variants": [
    {
     "name": "背景=浅底",
     "w": 576,
     "h": 288,
     "fill": "#FFFFFF",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#C9D3D4",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#0F2E33",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#0F2E33",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 66,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#0F2E33",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 138,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#0F2E33",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/tagline",
       "x": 288,
       "y": 192,
       "w": 120,
       "h": 36,
       "chars": "标语占位",
       "size": 30,
       "color": "#5B6B6F",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 126,
       "w": 60,
       "h": 18,
       "chars": "0.5X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/标语",
       "x": 292,
       "y": 168,
       "w": 60,
       "h": 18,
       "chars": "1X",
       "size": 14,
       "color": "#5B6B6F",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    },
    {
     "name": "背景=深底",
     "w": 576,
     "h": 288,
     "fill": "#0F2E33",
     "children": [
      {
       "op": "rect",
       "name": "安全空间/虚线框",
       "x": 1,
       "y": 1,
       "w": 574,
       "h": 286,
       "fill": null,
       "strokeColor": "#5C7A7D",
       "sw": 1,
       "dash": [
        6,
        5
       ]
      },
      {
       "op": "vector",
       "name": "图形/环",
       "x": 48,
       "y": 48,
       "w": 192,
       "h": 192,
       "path": "M 178.687 91.667 A 82.8 82.8 0 1 1 108.953 14.219",
       "strokeColor": "#FFFFFF",
       "sw": 26.400000000000002,
       "dash": null
      },
      {
       "op": "ellipse",
       "name": "图形/节点",
       "x": 192.336,
       "y": 75.384,
       "w": 26.400000000000002,
       "h": 26.400000000000002,
       "fill": "#FFFFFF",
       "strokeColor": null,
       "sw": 1
      },
      {
       "op": "text",
       "name": "字标/zh",
       "x": 288,
       "y": 66,
       "w": 240,
       "h": 72,
       "chars": "栖集空间",
       "size": 60,
       "color": "#FFFFFF",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/en",
       "x": 288,
       "y": 138,
       "w": 240,
       "h": 36,
       "chars": "QIJI SPACE",
       "size": 30,
       "color": "#FFFFFF",
       "weight": "Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "字标/tagline",
       "x": 288,
       "y": 192,
       "w": 120,
       "h": 36,
       "chars": "标语占位",
       "size": 30,
       "color": "#CFDADC",
       "weight": "Semi Bold",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/安全空间 2X",
       "x": 8,
       "y": 6,
       "w": 120,
       "h": 18,
       "chars": "2X 安全空间",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/总宽",
       "x": 8,
       "y": 264,
       "w": 560,
       "h": 18,
       "chars": "20X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "RIGHT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形 8X",
       "x": 48,
       "y": 248,
       "w": 192,
       "h": 18,
       "chars": "8X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/图形↔字标",
       "x": 240,
       "y": 26,
       "w": 48,
       "h": 18,
       "chars": "2X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "CENTER",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/中文↔英文",
       "x": 292,
       "y": 126,
       "w": 60,
       "h": 18,
       "chars": "0.5X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      },
      {
       "op": "text",
       "name": "标注/标语",
       "x": 292,
       "y": 168,
       "w": 60,
       "h": 18,
       "chars": "1X",
       "size": 14,
       "color": "#FFFFFF",
       "weight": "Regular",
       "align": "LEFT",
       "vAlign": "CENTER"
      }
     ]
    }
   ]
  }
 ],
 "pageWidth": 2480,
 "pageHeight": 4686
};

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