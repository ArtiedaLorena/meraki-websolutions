import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${site.url}/brand/logo-meraki.jpg`,
        `${site.url}/brand/logo-mark.png`,
        ...projects.map((project) => `${site.url}${project.image}`),
      ],
      alternates: {
        languages: {
          "es-AR": site.url,
          es: site.url,
        },
      },
    },
  ];
}
