import { SYARIKAT } from "@/data/kandungan";

/* Setiap halaman disenaraikan dengan alternatif bahasanya, supaya Google
   tahu kedua-dua versi adalah halaman yang sama dalam bahasa berbeza. */
export default function sitemap() {
  const t = new Date();
  const u = SYARIKAT.laman;
  return [
    { url: u,               lastModified: t, changeFrequency: "weekly", priority: 1.0,
      alternates: { languages: { ms: u, en: `${u}/en` } } },
    { url: `${u}/en`,       lastModified: t, changeFrequency: "weekly", priority: 1.0,
      alternates: { languages: { ms: u, en: `${u}/en` } } },
    { url: `${u}/privasi`,  lastModified: t, changeFrequency: "yearly", priority: 0.3 },
    { url: `${u}/terma`,    lastModified: t, changeFrequency: "yearly", priority: 0.3 },
    { url: `${u}/en/privacy`, lastModified: t, changeFrequency: "yearly", priority: 0.3 },
    { url: `${u}/en/terms`,   lastModified: t, changeFrequency: "yearly", priority: 0.3 },
  ];
}
