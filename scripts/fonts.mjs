import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const python = process.platform === "win32" ? ".venv/Scripts/python.exe" : ".venv/bin/python";
const sources = [".font-sources/ship.ttf", ".font-sources/source.otf"];
if ([python, ...sources].every(existsSync)) {
  execFileSync(python, ["scripts/subset.py", ...sources], { stdio: "inherit" });
} else if (process.argv.includes("--optional")) {
  console.log("未配置本地字体工具，使用仓库已有的 WOFF2 子集。");
} else {
  console.error("请根据 README 的字体工具说明准备 .venv 和 .font-sources。");
  process.exitCode = 1;
}
