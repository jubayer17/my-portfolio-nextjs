import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        { url: SITE_URL, lastModified, priority: 1 },
        { url: `${SITE_URL}/projects`, lastModified, priority: 0.8 },
        { url: `${SITE_URL}/work`, lastModified, priority: 0.8 },
        { url: `${SITE_URL}/contact`, lastModified, priority: 0.6 },
    ];
}
