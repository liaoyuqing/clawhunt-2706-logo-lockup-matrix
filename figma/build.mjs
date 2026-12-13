// 把生成的场景数据注入插件代码，产出 figma/code.js（Figma 直接可跑，无需构建依赖）。
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const tpl = readFileSync(join(root, "figma", "src", "plugin.js"), "utf8");
const data = readFileSync(join(root, "figma", "plugin-data.json"), "utf8");
const out = tpl.replace("__DATA__", data);
if (out.includes("__DATA__")) throw new Error("DATA 未注入");
writeFileSync(join(root, "figma", "code.js"), out, "utf8");
console.log("figma/code.js 已生成：" + out.length + " 字节");
