import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { SYARIKAT, HERO, SOALAN } from "@/data/kandungan";
import Jejak from "@/components/Jejak";
import "./globals.css";

const papar = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--fon-papar",
  display: "swap",
});

const teks = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fon-teks",
  display: "swap",
});

/* Metadata SEO. Tajuk dan huraian inilah yang muncul dalam hasil Google,
   jadi ia perlu berbunyi seperti ayat manusia, bukan senarai kata kunci. */
export const metadata = {
  metadataBase: new URL(SYARIKAT.laman),
  title: {
    default: `Daftar Sdn. Bhd. dalam 3 Hari | ${SYARIKAT.nama}`,
    template: `%s | ${SYARIKAT.nama}`,
  },
  description: HERO.sub,
  keywords: [
    "daftar sdn bhd", "setiausaha syarikat", "company secretary malaysia",
    "penubuhan syarikat", "SSM", "yuran setiausaha syarikat",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ms_MY",
    url: SYARIKAT.laman,
    siteName: SYARIKAT.nama,
    title: `Daftar Sdn. Bhd. dalam 3 Hari | ${SYARIKAT.nama}`,
    description: HERO.sub,
  },
  twitter: { card: "summary_large_image", title: SYARIKAT.nama, description: HERO.sub },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#12333D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  /* Data berstruktur. Ini yang membolehkan Google memaparkan soalan lazim
     terus dalam hasil carian, dan mengenali perniagaan ini sebagai
     perkhidmatan profesional tempatan. */
  const skema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SYARIKAT.laman}/#perniagaan`,
        name: SYARIKAT.namaPenuh,
        description: HERO.sub,
        url: SYARIKAT.laman,
        telephone: SYARIKAT.telefon,
        email: SYARIKAT.emel,
        address: { "@type": "PostalAddress", addressLocality: "Kuala Lumpur", addressCountry: "MY" },
        areaServed: { "@type": "Country", name: "Malaysia" },
        priceRange: "RM",
      },
      {
        "@type": "FAQPage",
        mainEntity: SOALAN.map((x) => ({
          "@type": "Question",
          name: x.s,
          acceptedAnswer: { "@type": "Answer", text: x.j },
        })),
      },
    ],
  };

  return (
    <html lang="ms" className={`${papar.variable} ${teks.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(skema) }}
        />
        {children}
        <Jejak />
      </body>
    </html>
  );
}
