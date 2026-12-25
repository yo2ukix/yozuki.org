# yozuki.org

运行 `npm ci` 安装依赖，`npm run dev` 本地预览。个人资料在 src/profile.ts。

把写好的 Markdown 文件放入 src/posts/ 即可。无需模板。该目录中的文章都会参与发布。
标题默认取第一个一级标题，没有则取文件名。日期优先使用文章头部的 date，然后使用完整 Git 历史中首次提交的日期，最后取文件修改日期。浅克隆可能缺少早期记录。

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

## 带附件的文章

也可以把整个文章目录放入 src/posts/。例如 src/posts/linux-notes/index.md 的地址为 /blog/linux-notes/。
同级 assets/ 子目录里的图片和附件可直接使用相对路径。

```md
![截图](./assets/screen.png)
[下载](./assets/archive.zip)
```

需要下载卡片时，可选填 `files: ["archive.zip"]`，优先使用本篇 assets/ 里的文件，其次查找 public/files/。
同名的单文件文章和目录文章不能同时存在。

assets/ 和 public/files/ 中的文件都会公开，包括未引用的文件。只放公开内容。
新资源默认不进 Git。请单独备份，换机器时构建前同步回原路径，或直接部署本地生成的 dist/。
