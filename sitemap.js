import { SYARIKAT } from "@/data/kandungan";

/* Next.js menjana /sitemap.xml secara automatik dari fail ini.
   Tambah entri baharu di sini setiap kali anda tambah halaman. */
export default function sitemap() {
  const kini = new Date();
  return [
    { url: SYARIKAT.laman,              lastModified: kini, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SYARIKAT.laman}/privasi`, lastModified: kini, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${SYARIKAT.laman}/terma`,   lastModified: kini, changeFrequency: "yearly",  priority: 0.3 },
  ];
}
