import type { MetadataRoute } from "next"
import { getCategories, getTools } from "@/lib/tools"
import { SITE_URL } from "@/lib/site"

const STATIC_PATHS: readonly string[] = [
  "",
  "/categories",
  "/blog",
  "/pricing",
  "/submit",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, tools] = await Promise.all([getCategories(), getTools()])
  const now = new Date()

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now })),
    ...categories.map((category) => ({ url: `${SITE_URL}/category/${category.slug}`, lastModified: now })),
    ...tools.map((tool) => ({ url: `${SITE_URL}/tool/${tool.slug}`, lastModified: now })),
  ]
}
