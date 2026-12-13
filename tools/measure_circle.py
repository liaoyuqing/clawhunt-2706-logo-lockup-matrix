"""圆形裁切实测：从渲染图量出「图形四向到圆边的留白」，验证四向一致。

口径：图形外接圆半径 = 4X，容器 ⌀12X，故四向留白应各为 2X。
输入：docs/screenshots/circle-crop@2x.png（device_scale_factor=2 渲染）
输出：docs/checks/circle-crop-measure.json
"""
import json
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "docs", "screenshots", "circle-crop@2x.png")
OUT = os.path.join(ROOT, "docs", "checks", "circle-crop-measure.json")

INK = (15, 46, 51)
ACCENT = (201, 127, 88)
COLOR_TOL = 40
BAND = 7          # 垂直带宽（px），跨过虚线缺口
RADIUS_TOL = 6    # 环半径搜索窗口（px）
EXPECT_TOL = 4    # 四向留白最大允许差（px @2x）


def close(p, target, tol=COLOR_TOL):
    return p[3] > 40 and all(abs(p[i] - target[i]) <= tol for i in range(3))


def bbox_ink(img, region):
    px, (w, h) = img.load(), img.size
    x0, y0, x1, y1 = region
    left, top, right, bottom = w, h, -1, -1
    for y in range(max(y0, 0), min(y1, h)):
        for x in range(max(x0, 0), min(x1, w)):
            if close(px[x, y], INK):
                left, top = min(left, x), min(top, y)
                right, bottom = max(right, x), max(bottom, y)
    if right < 0:
        return None
    return (left, top, right + 1, bottom + 1)


def ring_offset(img, cx, cy, dx, dy, expect):
    """从图形中心沿轴向找外圈虚线的距离；在 expect 附近 ±RADIUS_TOL 内取带内命中。"""
    px, (w, h) = img.load(), img.size
    best = None
    for k in range(int(expect) - RADIUS_TOL, int(expect) + RADIUS_TOL + 1):
        for off in range(-BAND, BAND + 1):
            x = cx + dx * k + (off if dy else 0)
            y = cy + dy * k + (off if dx else 0)
            if not (0 <= x < w and 0 <= y < h):
                continue
            if close(px[x, y], ACCENT):
                if best is None or abs(k - expect) < abs(best - expect):
                    best = k
                break
    return best


def main():
    if not os.path.exists(SRC):
        print("missing " + SRC)
        return 2
    img = Image.open(SRC).convert("RGBA")
    w, h = img.size
    # 只在图像中心区域找图形，排除下方说明文字
    region = (int(w * 0.5 - 170), int(h * 0.5 - 150), int(w * 0.5 + 170), int(h * 0.5 + 150))
    mark = bbox_ink(img, region)
    if not mark:
        print("FAIL: 未找到图形（ink #0F2E33）")
        return 1
    mw, mh = mark[2] - mark[0], mark[3] - mark[1]
    cx = (mark[0] + mark[2]) / 2.0
    cy = (mark[1] + mark[3]) / 2.0
    x_px = (mw + mh) / 16.0            # 图形 8X × 8X
    expect = 6 * x_px                  # 容器半径 6X

    kr = ring_offset(img, int(cx), int(cy), 1, 0, expect)
    kl = ring_offset(img, int(cx), int(cy), -1, 0, expect)
    kd = ring_offset(img, int(cx), int(cy), 0, 1, expect)
    ku = ring_offset(img, int(cx), int(cy), 0, -1, expect)
    if None in (kr, kl, kd, ku):
        print("FAIL: 四向未都能定位外圈虚线 %s (expect=%.1f px)" % ({"right": kr, "left": kl, "down": kd, "up": ku}, expect))
        return 1

    edges = {"left": cx - kl, "right": cx + kr, "top": cy - ku, "bottom": cy + kd}
    margins = {
        "left": mark[0] - edges["left"],
        "right": edges["right"] - mark[2],
        "top": mark[1] - edges["top"],
        "bottom": edges["bottom"] - mark[3],
    }
    spread = max(margins.values()) - min(margins.values())
    disc_w = edges["right"] - edges["left"]
    disc_h = edges["bottom"] - edges["top"]

    result = {
        "source": "docs/screenshots/circle-crop@2x.png",
        "scale": "2x（Playwright device_scale_factor=2）",
        "unit_px": round(x_px, 3),
        "mark_px": {"w": round(mw, 2), "h": round(mh, 2), "bbox": [round(v, 2) for v in mark]},
        "disc_px": {"w": round(disc_w, 2), "h": round(disc_h, 2), "edges": {k: round(v, 2) for k, v in edges.items()}},
        "margins_px": {k: round(v, 2) for k, v in margins.items()},
        "margins_in_X": {k: round(v / x_px, 3) for k, v in margins.items()},
        "expected_margin_X": 2.0,
        "expected_margin_px": round(2 * x_px, 2),
        "spread_px": round(spread, 2),
        "tolerance_px": EXPECT_TOL,
    }
    result["pass"] = spread <= EXPECT_TOL and all(abs(v / x_px - 2.0) < 0.2 for v in margins.values())

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=2)

    print("unit X = %.3f px, mark = %.2f x %.2f px, container = %.2f x %.2f px" % (x_px, mw, mh, disc_w, disc_h))
    print("margins L/R/T/B = %.2f/%.2f/%.2f/%.2f px" % (margins["left"], margins["right"], margins["top"], margins["bottom"]))
    print("margins in X   = %.3f/%.3f/%.3f/%.3f (expect 2.000)" % tuple(margins[k] / x_px for k in ("left", "right", "top", "bottom")))
    print("spread = %.2f px (tol %d px)" % (spread, EXPECT_TOL))
    print("PASS 四向留白一致" if result["pass"] else "FAIL 四向留白不一致")
    return 0 if result["pass"] else 1


if __name__ == "__main__":
    sys.exit(main())