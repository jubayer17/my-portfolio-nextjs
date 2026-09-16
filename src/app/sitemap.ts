import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://jubayer-ahmed.vercel.app";
    const now = new Date();

    // Projects live as anchored entries on /projects rather than as their own
    // routes, so there is nothing per-project to list here.
    return [
        { url: `${baseUrl}/`, lastModified: now, priority: 1 },
        { url: `${baseUrl}/work`, lastModified: now, priority: 0.8 },
        { url: `${baseUrl}/projects`, lastModified: now, priority: 0.8 },
        { url: `${baseUrl}/contact`, lastModified: now, priority: 0.6 },
    ];
}
