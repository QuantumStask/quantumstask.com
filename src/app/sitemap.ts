import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { productPath, products } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...products.map(({ slug }) => productPath(slug))].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
}
