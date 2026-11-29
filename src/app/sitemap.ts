import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const INDEXABLE_ROUTES = [
  "/",
  "/about",
  "/analyzer",
  "/btx",
  "/clear-signing",
  "/infra",
  "/mip-3",
  "/mip-4",
  "/mip-7",
  "/mip-8",
  "/mip-10",
  "/mip-11",
  "/mip-12",
  "/mip-15",
  "/mip-16",
  "/mip-18",
  "/mip-19",
  "/mip-20",
  "/mip-21",
  "/mip-23",
  "/mip-24",
  "/monad-101",
  "/spam-mev",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((path) => ({ url: absoluteUrl(path) }));
}
