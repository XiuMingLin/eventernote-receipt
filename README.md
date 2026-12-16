# Live Receipt · 年度观演小票

[打开在线生成器](https://xiuminglin.github.io/eventernote-receipt/)

输入 Eventernote 公开 ID 或个人主页链接，选择年份，生成可下载的 PNG 长图。按活动编号去重，同一天的不同场次分别保留。可隐藏账号、排除活动、手动修改城市。示例为虚构演出。

## 数据说明

- GitHub Pages 静态站点。浏览器通过 Jina Reader 查询 Eventernote 年度活动列表。公开 ID、年份、页码和请求信息会经过第三方服务，可能被缓存或记录。本站不设置数据库，不上传生成的图片。
- 只纳入日本时间当日及之前的活动。列表不代表已实际入场。城市通过部分会场编号和名称推断，请在导出前核对。未识别的城市不计入合计。
- 上游限流、网络环境、隐私设置、网站格式改变都可能影响读取。长图按浏览器画布大小缩放，场次较多时建议分批导出。

## 部署

将仓库 main 分支根目录发布到 GitHub Pages 即可，无需构建或 API 密钥。index.html 提供界面，app.js 负责读取和筛选，render.js 用 Canvas 排版。非 Eventernote 官方项目。

## 语言 / 言語 / Languages

中文、日本語、English。界面和导出图片跟随语言选择，演出名及会场名保留原文。浏览器仅在本地保存语言偏好。

