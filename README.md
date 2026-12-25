# yozuki.org

运行 `npm ci` 安装依赖，`npm run dev` 本地预览。个人资料在 src/profile.ts。

把写好的 Markdown 文件放入 src/posts/ 即可。无需模板。该目录中的文章都会参与发布。
标题默认取第一个一级标题，没有则取文件名。日期默认取文件修改日期，重新检出仓库时可能变化。

如需固定日期、指定标签或添加下载卡片，可在文章开头选填以下字段。

```yaml
---
date: "2026-12-25"
tags: [Linux, 运维]
files: ["清单.md"]
---
```

附件放入 public/files/，会随站点公开。带附件的文章自动添加资源标签。
运行 `npm run build` 生成 dist/，用 `npm run preview` 检查正式版本。
