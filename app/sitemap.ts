import type { MetadataRoute } from "next";
import { SITE_URL } from "./_lib/site";

// 下書き中（noindex）の /rpo と /folia は載せていない。公開するときに robots を外し、ここにも追加する。
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
