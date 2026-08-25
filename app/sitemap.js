import { SYARIKAT } from "@/data/kandungan";

/* Next.js menjana /sitemap.xml secara automatik dari fail ini.
   Tambah entri baharu di sini setiap kali anda tambah halaman. */
export default function sitemap() {
  return [
    { url: SYARIKAT.laman, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  ];
}
