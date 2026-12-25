import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import { relative } from "node:path";

export function postDate(file: string) {
  // Use the original Git author timestamp, not checkout time.
  let timestamp = "";
  try {
    timestamp =
      execFileSync(
        "git",
        [
          "log",
          "--follow",
          "--diff-filter=A",
          "--format=%aI",
          "--",
          relative(process.cwd(), file),
        ],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
      )
        .trim()
        .split("\n")
        .pop() ?? "";
  } catch {
    // A source archive may have no Git history.
  }
  return (
    timestamp ? new Date(timestamp) : statSync(file).mtime
  ).toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
}
