import type { MetadataRoute } from "next";
import { projects } from "../data/projects";

const BASE = "https://rakeshnv.dev";

const paths = [
  "",
  "/projects",
  ...projects.map((p) => `/projects/${p.slug}`),
  "/journey",
  "/skills",
  "/teaching",
  "/achievements",
  "/resume",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
