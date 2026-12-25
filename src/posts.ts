import type { MarkdownInstance } from "astro";
import { statSync } from "node:fs";
import { z } from "astro/zod";

const date = z.iso.date();
const metadata = z.object({
  title: z.string().trim().min(1).optional(),
  date: date.optional(),
  updated: date.optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
  file: z.string().optional(),
  files: z.array(z.string()).default([]),
});

function attachment(name: string, path: string) {
  if (!name || /[\\/]/.test(name) || name.startsWith("."))
    throw new Error(path + " 附件必须是 public/files 下的文件名");
  const info = statSync("public/files/" + name, { throwIfNoEntry: false });
  if (!info?.isFile())
    throw new Error(path + " 找不到附件 public/files/" + name);
  const unit = Math.min(
    3,
    Math.floor(Math.log(Math.max(1, info.size)) / Math.log(1024)),
  );
  return {
    name,
    size:
      (info.size / 1024 ** unit).toFixed(unit ? 1 : 0) +
      " " +
      ["B", "KiB", "MiB", "GiB"][unit],
  };
}

const files = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  "./posts/*.md",
  { eager: true },
);
export const posts = Object.entries(files)
  .flatMap(([path, page]) => {
    const result = metadata.safeParse(page.frontmatter ?? {});
    if (!result.success)
      throw new Error(path + " 文章信息有误 " + result.error.message);
    const meta = result.data;
    const slug = path.split("/").pop()!.slice(0, -3);
    const heading = page.getHeadings().find(h => h.depth === 1)?.text;
    const title = meta.title ?? (heading || slug);
    const date = meta.date ?? statSync(page.file).mtime.toLocaleDateString("sv-SE", {timeZone:"Asia/Shanghai"});
    const names = new Set(meta.file ? [meta.file, ...meta.files] : meta.files);
    const tags = new Set(meta.tags);
    if (names.size) tags.add("资源");
    const words =
      page.rawContent().match(/\p{Script=Han}|[a-zA-Z0-9]+/gu)?.length ?? 0;
    return [
      {
        ...meta,
        page,
        words,
        tags: [...tags],
        attachments: [...names].map((name) => attachment(name, path)),
        slug, title, date,
      },
    ];
  })
  .sort((a, b) => b.date.localeCompare(a.date));
