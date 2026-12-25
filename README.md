# yozuki.org

首次运行 npm ci 安装依赖，npm run dev 启动本地预览。个人资料在 src/profile.ts。

运行 `npm run new -- my-post "文章标题"`，编辑 src/posts/my-post.md。
文件名决定文章网址 /blog/my-post/。日期使用带引号的 YYYY-MM-DD。
可加 updated 字段记录更新日期。标签写为 `tags: [Linux, 运维]`。

公开附件放到 public/files/，在文章头部写 `files: ["清单.md", "示例.zip"]`。
系统自动添加资源标签。即使文章是草稿，附件仍随站点公开。

草稿在本地开发模式可见。发布前将 draft 改为 false。
运行 npm run build 生成 dist/，再用 npm run preview 检查正式版本。

用 git status 和 git diff 检查修改。用 git add 指定文件，再用 git commit -m "说明" 创建本地版本。git log --oneline 查看历史。提交的草稿也会进入 Git 历史。
