# yozuki.org

## 日常维护

首次在新机器上运行 `npm ci`。日常用 `npm run dev` 开启预览，保存修改后浏览器自动刷新。

| 想改的内容 | 编辑位置 |
| --- | --- |
| 昵称、签名、联系方式、技术栈、兴趣 | [src/profile.ts](src/profile.ts) |
| 页脚随机句子 | [src/quotes.txt](src/quotes.txt)，每行一句 |
| 博客 | [src/posts/](src/posts/)，放入写好的 Markdown |
| 页面结构、全站导航、背景 | [Me](src/pages/me.astro)、[布局](src/Layout.astro)、[天空](src/Sky.astro) |

改完运行 `npm run build`，再用 `npm run preview` 检查。构建只生成本地 dist/，不会发布。不要直接修改 dist/。
用 `git status --short` 检查变更，提交内容时一并提交 public/fonts/ 下更新的 WOFF2 文件。

页脚忽略空行、重复句子和以 # 开头的行。空句库隐藏，只有一句时固定显示，两句以上可点击更换。

## 博客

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

## 字体工具（换机器时可选）

本机已配置，运行 `npm run build` 时会自动更新昵称、签名和页脚字库。预览时需要立即补字可运行 `npm run fonts`。没有工具的环境会直接用仓库中的子集。

在新机器上重新配置时，下载 [Shippori Mincho Medium](https://raw.githubusercontent.com/google/fonts/main/ofl/shipporimincho/ShipporiMincho-Medium.ttf) 和 [思源宋体 CN Regular](https://raw.githubusercontent.com/adobe-fonts/source-han-serif/release/SubsetOTF/CN/SourceHanSerifCN-Regular.otf)，分别存为项目目录中的 .font-sources/ship.ttf 和 .font-sources/source.otf，使用 Node.js 22.6+ 和 Python 3 运行以下命令。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install fonttools==4.69.1 brotli==1.2.0
npm run fonts
```

完整字体不进入 Git。Yozuki Name、Yozuki Quote 和 Yozuki Footer 子集按 SIL OFL 1.1 分发，许可随站点保存在 public/fonts/。中文正文只调用本地字体。
