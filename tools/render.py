# -*- coding: utf-8 -*-
"""把 SVG / 规范页渲染成 PNG 与 PDF 证据（Playwright + 本机 Edge）。"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SHOTS = ROOT / "docs" / "screenshots"
SHOTS.mkdir(parents=True, exist_ok=True)
DIAG = ROOT / "docs" / "diagrams"
SPEC = ROOT / "spec"
SPEC.mkdir(exist_ok=True)

EDGE = r"C:\Program Files (x86)\Microsoft Edge\Application\msedge.exe"


def intrinsic(svg_text):
    import re
    m = re.search(r'width="([\d.]+)" height="([\d.]+)"', svg_text)
    return float(m.group(1)), float(m.group(2))


def render_svg(page, svg_path: Path, out: Path, scale=4):
    svg = svg_path.read_text(encoding="utf-8")
    w, h = intrinsic(svg)
    inline = svg.replace("<svg ", '<svg style="display:block;width:100%;height:auto" ', 1)
    page.set_viewport_size({"width": int(w * scale / 2), "height": int(h * scale / 2)})
    page.set_content(
        f'<!doctype html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#fff}}</style></head>'
        f'<body><div id="wrap" style="width:{int(w * scale / 2)}px">{inline}</div></body></html>'
    )
    page.locator("#wrap").screenshot(path=str(out))
    return out


def main():
    manifest = json.loads((ROOT / "docs" / "manifest.json").read_text(encoding="utf-8"))
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx = browser.new_context(device_scale_factor=2, viewport={"width": 1440, "height": 1000})
        page = ctx.new_page()

        made = []
        for item in manifest["combos"]:
            out = SHOTS / f"logo_{item['code']}@2x.png"
            render_svg(page, ROOT / item["file"], out, scale=4)
            made.append(out.name)

        for name in ["circle-crop", "circle-crop-dark", "mark-grid"]:
            out = SHOTS / f"{name}@2x.png"
            render_svg(page, DIAG / f"{name}.svg", out, scale=3)
            made.append(out.name)

        # 规范页逐节截图
        page.set_viewport_size({"width": 1440, "height": 1000})
        page.goto((ROOT / "board.html").as_uri())
        page.wait_for_timeout(600)
        for i in range(1, 8):
            sel = f"#s0{i}"
            if page.locator(sel).count():
                out = SHOTS / f"02-page-s0{i}.png"
                page.locator(sel).screenshot(path=str(out))
                made.append(out.name)

        # PDF 规范页
        page.emulate_media(media="print")
        page.pdf(path=str(SPEC / "2706-logo-spec.pdf"), format="A4", landscape=True,
                 print_background=True, margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
                 prefer_css_page_size=True)
        made.append("spec/2706-logo-spec.pdf")
        browser.close()
    print("rendered:", len(made))
    for m in made:
        print(" -", m)


if __name__ == "__main__":
    main()
