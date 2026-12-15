import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const baseUrl = "https://michaelanokam.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/projects"];

  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, `${baseUrl}/${l}${route}`])
          ),
          "x-default": `${baseUrl}/${routing.defaultLocale}${route}`,
        },
      },
    }))
  );
}
