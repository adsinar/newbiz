"use client";

import Script from "next/script";
import { JEJAK } from "@/data/kandungan";

/* ============================================================================
   PENJEJAKAN PENUKARAN

   Skrip hanya dimuatkan jika ID diisi dalam data/kandungan.js. Selagi
   kosong, tiada apa yang dihantar ke mana-mana — jadi laman tetap laju
   dan anda tidak mengumpul data sebelum anda perlukannya.

   NOTA PDPA: Akta Perlindungan Data Peribadi 2010 menghendaki notis dan
   kebenaran untuk pengumpulan data peribadi. Piksel penjejakan berada di
   kawasan kelabu, tetapi amalan yang selamat ialah mempunyai halaman
   Dasar Privasi yang menyatakan alat yang anda gunakan. Untuk pelawat
   Eropah, spanduk kebenaran adalah wajib.
   ========================================================================= */

export default function Jejak() {
  const { ga4, metaPixel, tiktok } = JEJAK;

  return (
    <>
      {ga4 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${ga4}');
          `}</Script>
        </>
      )}

      {metaPixel && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${metaPixel}');
          fbq('track', 'PageView');
        `}</Script>
      )}

      {tiktok && (
        <Script id="tiktok-pixel" strategy="afterInteractive">{`
          !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
          ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
          ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
          for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
          ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
          ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";
          ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,
          ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";
          o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];
          a.parentNode.insertBefore(o,a)};
          ttq.load('${tiktok}');ttq.page();}(window,document,'ttq');
        `}</Script>
      )}
    </>
  );
}

/* ---------------------------------------------------------------------------
   Panggil fungsi ini pada setiap tindakan yang bernilai kepada anda.
   Nama peristiwa dikekalkan konsisten merentas semua platform supaya
   laporan boleh dibandingkan.

   Peristiwa yang dijejak:
     hubungi_wasap   — klik butang WhatsApp
     hubungi_telefon — klik nombor telefon
     lihat_harga     — tatal ke bahagian harga
     hantar_borang   — borang prospek dihantar
   ------------------------------------------------------------------------ */
export function rekod(peristiwa, data = {}) {
  if (typeof window === "undefined") return;

  // Google Analytics 4
  if (window.gtag) window.gtag("event", peristiwa, data);

  // Meta — petakan ke peristiwa standardnya supaya pengoptimuman berfungsi
  if (window.fbq) {
    const petaMeta = {
      hubungi_wasap: "Contact",
      hubungi_telefon: "Contact",
      hantar_borang: "Lead",
      lihat_harga: "ViewContent",
    };
    const standard = petaMeta[peristiwa];
    if (standard) window.fbq("track", standard, data);
    else window.fbq("trackCustom", peristiwa, data);
  }

  // TikTok
  if (window.ttq) {
    const petaTikTok = { hantar_borang: "SubmitForm", hubungi_wasap: "Contact" };
    window.ttq.track(petaTikTok[peristiwa] || peristiwa, data);
  }
}

/** Membina pautan WhatsApp dengan mesej yang sudah diisi. */
export function pautanWasap(nombor, mesej) {
  return `https://wa.me/${nombor}?text=${encodeURIComponent(mesej)}`;
}
