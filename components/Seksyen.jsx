"use client";

import { SYARIKAT, HERO, BUKTI, SERVIS, PROSES, PAKEJ, TESTIMONI, SOALAN }
  from "@/data/kandungan";
import { rekod, pautanWasap } from "./Jejak";

const wasap = (mesej) => pautanWasap(SYARIKAT.whatsapp, mesej);

/* ========================== HERO ========================== */
export function Hero() {
  return (
    <header className="hero">
      <div className="bekas">
        <span className="lencana">{HERO.lencana}</span>
        <h1>{HERO.tajuk}</h1>
        <p className="hero-sub">{HERO.sub}</p>

        <div className="hero-btn">
          <a
            href={wasap("Hai, saya nak daftar Sdn. Bhd. Boleh terangkan proses dan harga?")}
            className="btn btn-wasap"
            target="_blank" rel="noopener noreferrer"
            onClick={() => rekod("hubungi_wasap", { lokasi: "hero" })}
          >
            {HERO.cta}
          </a>
          <a href="#harga" className="btn btn-garis" onClick={() => rekod("lihat_harga")}>
            {HERO.ctaKedua}
          </a>
        </div>

        <p className="hero-nota">{HERO.nota}</p>

        <div className="bukti">
          {BUKTI.map((b) => (
            <div key={b.label}>
              <b>{b.angka}</b>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ========================== SERVIS ========================== */
export function Servis() {
  return (
    <section className="seksyen seksyen-lembut" id="servis">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">Apa yang kami buat</p>
          <h2>Satu firma untuk semua urusan statutori anda</h2>
          <p>Daripada pendaftaran hari pertama sehingga pemfailan tahunan. Yuran tetap, tiada caj tersembunyi.</p>
        </div>

        <div className="grid-3">
          {SERVIS.map((s) => (
            <article className="kad" key={s.nama}>
              {s.popular && <span className="tag-popular">Paling diminta</span>}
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
export function Proses() {
  return (
    <section className="seksyen" id="proses">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">Cara ia berfungsi</p>
          <h2>Empat langkah, tiga hari, tanpa perlu ke pejabat</h2>
          <p>Semua urusan melalui WhatsApp. Anda tidak perlu bercuti untuk daftar syarikat.</p>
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
export function Harga() {
  return (
    <section className="seksyen seksyen-lembut" id="harga">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">Harga</p>
          <h2>Yuran tetap. Anda tahu berapa nak bayar sebelum mula.</h2>
          <p>Semua harga belum termasuk yuran SSM dan SST jika berkenaan.</p>
        </div>

        <div className="pakej">
          {PAKEJ.map((p) => (
            <div className={`pelan ${p.popular ? "pelan-popular" : ""}`} key={p.nama}>
              {p.popular && <span className="tag-popular">Paling popular</span>}
              <h3>{p.nama}</h3>
              <p className="untuk">{p.untuk}</p>
              <div className="nilai"><small>RM</small> {p.harga}</div>
              <p className="unit">{p.unit}</p>

              <ul>
                {p.isi.map((i) => <li key={i}>{i}</li>)}
              </ul>

              <a
                href={wasap(`Hai, saya berminat dengan pakej ${p.nama}. Boleh terangkan lanjut?`)}
                className={`btn btn-blok ${p.popular ? "btn-utama" : "btn-garis"}`}
                target="_blank" rel="noopener noreferrer"
                onClick={() => rekod("hubungi_wasap", { lokasi: "harga", pakej: p.nama })}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 26, color: "var(--dakwat-2)", fontSize: 15 }}>
          Tidak pasti pakej mana yang sesuai? WhatsApp kami dan kami beri pandangan jujur berdasarkan
          saiz dan jenis perniagaan anda — walaupun jawapannya anda belum perlukan Sdn. Bhd.
        </p>
      </div>
    </section>
  );
}

/* ========================== TESTIMONI ========================== */
export function Testimoni() {
  return (
    <section className="seksyen">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">Kata pelanggan</p>
          <h2>Perniagaan sebenar, orang sebenar</h2>
        </div>

        <div className="grid-3">
          {TESTIMONI.map((t) => (
            <blockquote className="testi" key={t.nama}>
              <div className="bintang" aria-label="5 daripada 5 bintang">★★★★★</div>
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
export function Soalan() {
  return (
    <section className="seksyen seksyen-lembut" id="soalan">
      <div className="bekas">
        <div className="kepala">
          <p className="eyebrow">Soalan lazim</p>
          <h2>Perkara yang orang selalu tanya</h2>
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
export function Ajakan() {
  return (
    <section className="seksyen">
      <div className="bekas">
        <div className="ajakan">
          <h2>Sedia untuk mula?</h2>
          <p>
            WhatsApp kami nama syarikat yang anda mahu. Kami semak ketersediaannya di SSM
            pada hari yang sama, percuma.
          </p>
          <div className="btn-wrap">
            <a
              href={wasap("Hai, saya nak semak nama syarikat. Nama yang saya mahu ialah:")}
              className="btn btn-wasap"
              target="_blank" rel="noopener noreferrer"
              onClick={() => rekod("hubungi_wasap", { lokasi: "ajakan" })}
            >
              Semak nama saya
            </a>
            <a
              href={`tel:${SYARIKAT.telefon}`}
              className="btn btn-garis"
              onClick={() => rekod("hubungi_telefon", { lokasi: "ajakan" })}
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
export function WasapApung() {
  return (
    <a
      href={wasap("Hai, saya nak tanya pasal pendaftaran syarikat.")}
      className="wasap-apung"
      target="_blank" rel="noopener noreferrer"
      aria-label="WhatsApp kami"
      onClick={() => rekod("hubungi_wasap", { lokasi: "apung" })}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5l-1-2.2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4z"/>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>
      </svg>
    </a>
  );
}
