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

## 更新首屏字体

修改 src/profile.ts 中的 displayName 或 quote 后，下载 [Shippori Mincho Medium](https://raw.githubusercontent.com/google/fonts/main/ofl/shipporimincho/ShipporiMincho-Medium.ttf) 和 [思源宋体 CN Regular](https://raw.githubusercontent.com/adobe-fonts/source-han-serif/release/SubsetOTF/CN/SourceHanSerifCN-Regular.otf)，在项目根目录运行以下命令（假设字体在 Downloads 目录）。普通博客更新不需要这一步。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install fonttools brotli
.venv/bin/python scripts/subset.py ~/Downloads/ShipporiMincho-Medium.ttf ~/Downloads/SourceHanSerifCN-Regular.otf
```

脚本以 Node.js 22.6+ 读取个人资料。将生成的 public/fonts/yozuki-name.woff2 和 yozuki-quote.woff2 提交即可，部署环境无需 Python 或完整字体。两个子集分别重命名为 Yozuki Name、Yozuki Quote，按 SIL OFL 1.1 分发。字体许可随站点保存在 public/fonts/。中文正文只调用本地字体。

## 页脚句子

编辑 `src/quotes.txt`，每行一句，出处可直接写在句末。空行、重复句子和以 # 开头的行会被忽略。内容会随网站公开。没有句子时隐藏，只有一句时固定显示，两句以上可点击更换。

页脚也使用思源宋体。更新 src/quotes.txt 后可用同一命令重新生成 public/fonts/yozuki-footer.woff2。未收录的新字会回退到本地宋体。
