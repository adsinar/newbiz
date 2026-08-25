"use client";

import { rekod, pautanWasap } from "./Jejak";

/* Setiap seksyen menerima objek kandungan `k`. Kandungan BM dan EN
   mempunyai bentuk yang sama, jadi komponen yang sama melayani kedua-duanya.
   Untuk menambah bahasa ketiga, salin data/en.js dan terjemahkannya —
   tiada komponen perlu disentuh. */

const wa = (k, mesej) => pautanWasap(k.SYARIKAT.whatsapp, mesej);

/* ========================== HERO ========================== */
export function Hero({ k, bahasa }) {
  const { HERO, BUKTI, WASAP } = k;
  return (
    <header className="hero">
      <div className="bekas">
        <span className="lencana">{HERO.lencana}</span>
        <h1>{HERO.tajuk}</h1>
        <p className="hero-sub">{HERO.sub}</p>

        <div className="hero-btn">
          <a
            href={wa(k, WASAP.daftar)} className="btn btn-wasap"
            target="_blank" rel="noopener noreferrer"
            onClick={() => rekod("hubungi_wasap", { lokasi: "hero", bahasa })}
          >
            {HERO.cta}
          </a>
          <a href="#harga" className="btn btn-garis" onClick={() => rekod("lihat_harga", { bahasa })}>
            {HERO.ctaKedua}
          </a>
        </div>

        <p className="hero-nota">{HERO.nota}</p>

        <div className="bukti">
          {BUKTI.map((b) => (
            <div key={b.label}><b>{b.angka}</b><span>{b.label}</span></div>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ========================== SERVIS ========================== */
export function Servis({ k }) {
  const { SERVIS, UI } = k;
  return (
    <section className="seksyen seksyen-lembut" id="servis">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">{UI.servisEyebrow}</p>
          <h2>{UI.servisTajuk}</h2>
          <p>{UI.servisSub}</p>
        </div>
        <div className="grid-3">
          {SERVIS.map((s) => (
            <article className="kad" key={s.nama}>
              {s.popular && <span className="tag-popular">★</span>}
              <span className="ikon" aria-hidden="true">{s.ikon}</span>
              <h3>{s.nama}</h3>
              <p>{s.huraian}</p>
              <span className="harga">{s.harga}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== PROSES ========================== */
export function Proses({ k }) {
  const { PROSES, UI } = k;
  return (
    <section className="seksyen" id="proses">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">{UI.prosesEyebrow}</p>
          <h2>{UI.prosesTajuk}</h2>
          <p>{UI.prosesSub}</p>
        </div>
        <div className="proses">
          {PROSES.map((p) => (
            <div className="langkah" key={p.no}>
              <div className="no">{p.no}</div>
              <h3>{p.tajuk}</h3>
              <p>{p.teks}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== PAKEJ ========================== */
export function Harga({ k, bahasa }) {
  const { PAKEJ, UI, WASAP } = k;
  return (
    <section className="seksyen seksyen-lembut" id="harga">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">{UI.hargaEyebrow}</p>
          <h2>{UI.hargaTajuk}</h2>
          <p>{UI.hargaSub}</p>
        </div>

        <div className="pakej">
          {PAKEJ.map((p) => (
            <div className={`pelan ${p.popular ? "pelan-popular" : ""}`} key={p.nama}>
              {p.popular && <span className="tag-popular">★</span>}
              <h3>{p.nama}</h3>
              <p className="untuk">{p.untuk}</p>
              <div className="nilai"><small>RM</small> {p.harga}</div>
              <p className="unit">{p.unit}</p>
              <ul>{p.isi.map((i) => <li key={i}>{i}</li>)}</ul>
              <a
                href={wa(k, WASAP.pakej.replace("{pakej}", p.nama))}
                className={`btn btn-blok ${p.popular ? "btn-utama" : "btn-garis"}`}
                target="_blank" rel="noopener noreferrer"
                onClick={() => rekod("hubungi_wasap", { lokasi: "harga", pakej: p.nama, bahasa })}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 26, color: "var(--dakwat-2)", fontSize: 15 }}>{UI.hargaNota}</p>
      </div>
    </section>
  );
}

/* ========================== TESTIMONI ========================== */
export function Testimoni({ k }) {
  const { TESTIMONI, UI } = k;
  return (
    <section className="seksyen">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">{UI.testiEyebrow}</p>
          <h2>{UI.testiTajuk}</h2>
        </div>
        <div className="grid-3">
          {TESTIMONI.map((t) => (
            <blockquote className="testi" key={t.nama}>
              <div className="bintang" aria-label="5/5">★★★★★</div>
              <p>{t.teks}</p>
              <b>{t.nama}</b>
              <span>{t.perniagaan}</span>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== SOALAN LAZIM ========================== */
export function Soalan({ k }) {
  const { SOALAN, UI } = k;
  return (
    <section className="seksyen seksyen-lembut" id="soalan">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">{UI.soalanEyebrow}</p>
          <h2>{UI.soalanTajuk}</h2>
        </div>
        <div className="faq">
          {SOALAN.map((x, i) => (
            <details key={x.s} open={i === 0}>
              <summary>{x.s}</summary>
              <p>{x.j}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== AJAKAN AKHIR ========================== */
export function Ajakan({ k, bahasa }) {
  const { SYARIKAT, UI, WASAP } = k;
  return (
    <section className="seksyen">
      <div className="bekas">
        <div className="ajakan">
          <h2>{UI.ajakanTajuk}</h2>
          <p>{UI.ajakanSub}</p>
          <div className="btn-wrap">
            <a
              href={wa(k, WASAP.nama)} className="btn btn-wasap"
              target="_blank" rel="noopener noreferrer"
              onClick={() => rekod("hubungi_wasap", { lokasi: "ajakan", bahasa })}
            >
              {UI.ajakanCta}
            </a>
            <a
              href={`tel:${SYARIKAT.telefon}`} className="btn btn-garis"
              onClick={() => rekod("hubungi_telefon", { lokasi: "ajakan", bahasa })}
            >
              {SYARIKAT.telefonPapar}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================== BUTANG TERAPUNG ========================== */
export function WasapApung({ k, bahasa }) {
  return (
    <a
      href={wa(k, k.WASAP.am)} className="wasap-apung"
      target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
      onClick={() => rekod("hubungi_wasap", { lokasi: "apung", bahasa })}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5l-1-2.2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4z"/>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>
      </svg>
    </a>
  );
}

/* ========================== SUSUNAN PENUH ========================== */
export function Halaman({ k, bahasa }) {
  return (
    <main>
      <Hero k={k} bahasa={bahasa} />
      <Servis k={k} />
      <Proses k={k} />
      <Harga k={k} bahasa={bahasa} />
      <Testimoni k={k} />
      <Soalan k={k} />
      <Ajakan k={k} bahasa={bahasa} />
    </main>
  );
}
