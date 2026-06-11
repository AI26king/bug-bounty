# 个人网站（Personal Site）

纯静态网站，无需构建步骤：`index.html` + `styles.css` + `script.js` + `data.js`。

## 本地预览

```bash
cd personal-site
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 改内容只需要动 `data.js`

| 要改什么 | 在哪里改 |
| --- | --- |
| 联系邮箱 / 频道链接 | `SITE` 对象 |
| 导航、标题、各区块文案（中英双语） | `I18N` 对象 |
| 个人简介要点 | `ABOUT_FACTS` 数组 |
| Vibe Coding 产品卡片 | `PRODUCTS` 数组（`status`: live / beta / building） |
| 高端旅游卖点 | `TRAVEL_POINTS` 数组 |
| Jaceai 频道视频 | `VIDEOS` 数组（把 `VIDEO_ID_x` 换成真实 YouTube 视频 ID） |

## 待补的占位内容（TODO）

1. `SITE.channelUrl` —— Jaceai 频道的真实链接
2. `VIDEOS` —— 真实视频 ID 和标题（视频 ID 是 `watch?v=` 后面那串字符）
3. `PRODUCTS` 里各产品的 `link`（如 WETI 上线地址）

## 部署

任何静态托管均可：GitHub Pages、Vercel、Cloudflare Pages。
整个 `personal-site/` 目录即站点根目录。
