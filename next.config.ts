import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 2026-12-18 にアプリ名を Folia から CACLI（カクライ）に変えた。
  // 古いアドレス /folia を開いた人や検索結果からも、新しいページへ案内する。
  async redirects() {
    return [{ source: "/folia", destination: "/cacli", permanent: true }];
  },
};

export default nextConfig;
