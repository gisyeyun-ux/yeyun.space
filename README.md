# 叶韵 · 个人作品集

[访问网站](https://yeyun.pages.dev/) · [Silver Path](https://yeyun.pages.dev/work/yinfa-road/)

Next.js 静态站点。使用 Node.js 24，运行 npm ci、npm run dev。本地内容在 src/content，样式在 src/app/globals.css。

npm run build 生成 out/。发布前必须用站点维护者本地保存的私有检查清单运行 npm run preflight。清单格式为项目根目录 preflight.local 中的 JSON 二维数组，每项由十六进制模式与脱敏标签组成。该文件不提交，缺失时发布检查会中止。
