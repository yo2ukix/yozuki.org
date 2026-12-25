import { writeFileSync } from "node:fs";
const [, , slug, title = slug] = process.argv;
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('用法：npm run new -- my-post "文章标题"');
  process.exit(1);
}
const date = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
const path = "src/posts/" + slug + ".md";
writeFileSync(path, [
  "---", "title: " + JSON.stringify(title), "date: " + JSON.stringify(date),
  "draft: true", "tags: []", "files: []", "---", "", ""
].join("\n"), { flag: "wx" });
console.log("已创建草稿 " + path);
