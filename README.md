personal website

## 资源分享

将同一文件上传到 GitHub Releases 和上海 VPS，在 `src/releases.json` 中添加记录并重新部署。示例中的地址需要替换为实际文件直链。

```json
[
  {
    "id": "001",
    "name": "示例工具.zip",
    "github": "https://github.com/OWNER/REPO/releases/download/v1/tool.zip",
    "shanghai": "https://downloads.example.org/tool.zip"
  }
]
```

序号是唯一的数字字符串，保留前导零。发布后不要重新编号。资源会按清单顺序显示在 `/release/`，博客里写 `[下载示例工具](/release/001)` 即可。

Cloudflare Worker 根据 request.cf.country 返回临时重定向。CN 优先使用上海地址，省略 shanghai 时统一使用 GitHub。上海源需配置 Content-Disposition 为 attachment，以便浏览器直接下载。跳转后源站故障不会自动切换。

用 `npx wrangler dev` 联调下载路由，Astro 开发服务器只预览页面。部署时使用仓库的 wrangler.jsonc，同时发布 Worker 和静态文件。
