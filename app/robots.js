import { SYARIKAT } from "@/data/kandungan";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SYARIKAT.laman}/sitemap.xml`,
  };
}
