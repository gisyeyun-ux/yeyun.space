import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 全静态导出：Cloudflare Pages 只接受静态产物，无 Node 运行时
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  output: "export",
  // 静态导出没有 next/image 的服务端优化端点
  images: { unoptimized: true },
  // 让 /work/<slug>/ 在无 rewrite 的静态托管上可直接访问
  trailingSlash: true,
};

export default nextConfig;
