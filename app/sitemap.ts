import type { MetadataRoute } from "next"
import { ALL_TOOLS, SITE } from "@/lib/config"

const STATIC_ROUTES = ["/", "/pricing", "/about", "/contact", "/privacy-policy", "/terms", "/login", "/signup"]

export default function sitemap(): MetadataRoute.Sitemap {
  return [...STATIC_ROUTES, ...ALL_TOOLS.map((t) => t.href)].map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : ALL_TOOLS.some((t) => t.href === path) ? 0.9 : 0.5,
  }))
}
