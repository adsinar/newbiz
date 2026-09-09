"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import * as api from "./api";

const BULAN = ["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"];
const BULAN_PENUH = ["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"];
const WARNA = { done:"#1E7A5E", soon:"#E0A331", due:"#C4443A", idle:"#4A3B66" };
const TODAY = new Date();
const TAHUN = TODAY.getFullYear();

const rm = (sen) => "RM " + ((sen || 0) / 100).toLocaleString("en-MY", { minimumFractionDigits:2, maximumFractionDigits:2 });
const hariTahun = (d) => Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
const pos = (d) => (hariTahun(d) / 365) * 100;
const bezaHari = (d) => Math.ceil((d - TODAY) / 864e5);
const tkh = (s) => { const d = new Date(s); return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const tkhPendek = (s) => { const d = new Date(s); return `${d.getDate()} ${BULAN[d.getMonth()]}`; };

const statusTrek = (it) => {
  if (it.status === "done" || it.status === "waived") return "done";
  const d = new Date(it.due_on);
  if (d < TODAY) return "due";
  if (bezaHari(d) <= 45) return "soon";
  return "idle";
};
const inisial = (n) => n.split(" ").filter(Boolean).map((x) => x[0]).slice(0, 2).join("").toUpperCase();

/* ============================================================ */
export default function Portal({ saya }) {
  const [tab, setTab] = useState("home");
  const [syarikat, setSyarikat] = useState(null);
  const [coId, setCoId] = useState(null);
  const [d, setD] = useState({ memuat:true, pegawai:[], trek:[], dok:[], katalog:[], bil:[], gerbang:[] });
  const [pilihBayar, setPilihBayar] = useState(null);
  const [ralat, setRalat] = useState("");
  const [sign, setSign] = useState(null);
  const [minta, setMinta] = useState(null);
  const [toast, setToast] = useState("");

  const co = syarikat?.find((c) => c.id === coId) || null;

  useEffect(() => {
    api.senaraiSyarikat()
      .then((s) => { setSyarikat(s); if (s.length) setCoId(s[0].id); })
      .catch((e) => setRalat(e.message));
  }, []);

  const muat = useCallback(async () => {
    if (!coId || !co) return;
    setD((x) => ({ ...x, memuat:true }));
    try {
      const [pegawai, trek, dok, katalog, bil, gerbang] = await Promise.all([
        api.pegawai(coId),
        api.pematuhan(coId, TAHUN),
        api.dokumen(coId),
        api.katalog(co.firm_id),
        api.invois(coId),
        api.senaraiGerbang(co.firm_id),
      ]);
      setD({ memuat:false, pegawai, trek, dok, katalog, bil, gerbang });
      setRalat("");
    } catch (e) {
      setRalat(e.message);
      setD((x) => ({ ...x, memuat:false }));
    }
  }, [coId, co]);

  useEffect(() => { muat(); }, [muat]);

  // Pengguna yang baru kembali dari gerbang bayaran. Parameter URL hanya
  // memberitahu kita bahawa dia pulang, bukan bahawa bayaran berjaya.
  // Panggilan balik gerbang yang menentukan itu, jadi kita tinjau pangkalan data.
  useEffect(() => {
    const k = api.semakKepulanganBayaran();
    if (!k) return;
    setToast(k.mesej);
    if (k.jenis === "batal" || !k.ref) return;

    let cuba = 0;
    const jam = setInterval(async () => {
      cuba++;
      try {
        const p = await api.statusPercubaan(k.ref);
        if (p?.status === "success") {
          clearInterval(jam);
          setToast("Bayaran disahkan. Terima kasih.");
          muat();
        } else if (p?.status === "failed") {
          clearInterval(jam);
          setToast("Bayaran tidak berjaya. Invois masih tertunggak.");
        }
      } catch { /* teruskan meninjau */ }

      if (cuba >= 8) {
        clearInterval(jam);
        setToast("Bayaran masih diproses. Kami kemas kini sebaik ia disahkan.");
        muat();
      }
    }, 2500);
    return () => clearInterval(jam);
  }, [muat]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const perluTtd = d.dok.filter(
    (x) => x.requires_signature && x.status !== "signed" &&
           !(x.signatures || []).some((s) => s.user_id === saya.id)
  );
  const belumBayar = d.bil.filter((b) => b.status === "issued" || b.status === "overdue");

  const nav = [
    { id:"home", g:"◈", n:"Papan pemuka", lot:perluTtd.length + belumBayar.length },
    { id:"co",   g:"▣", n:"Syarikat saya" },
    { id:"svc",  g:"✚", n:"Minta servis" },
    { id:"doc",  g:"▤", n:"Dokumen", lot:perluTtd.length },
    { id:"bil",  g:"₪", n:"Bil" },
  ];

  const buatTandatangan = async (dokId, nama) => {
    try {
      await api.tandatangan(dokId, nama, saya.id);
      setSign(null);
      setToast("Dokumen ditandatangani dan direkod");
      muat();
    } catch (e) { setToast("Gagal: " + e.message); }
  };

  const mulaBayar = async (inv, provider) => {
    setToast("Membuka gerbang bayaran…");
    try {
      await api.bayar(inv.id, provider);   // mengalihkan pelayar
    } catch (e) {
      setPilihBayar(null);
      setToast("Gagal: " + e.message);
    }
  };

  const hantarPermintaan = async (item, bila, nota) => {
    try {
      await api.mintaServis({ companyId:coId, catalogId:item.id, userId:saya.id, bila, nota });
      setMinta(null);
      setToast("Permintaan dihantar kepada firma anda");
    } catch (e) { setToast("Gagal: " + e.message); }
  };

  if (syarikat === null) return <main className="am-main"><Rangka /></main>;

  if (syarikat.length === 0) {
    return (
      <main className="am-main">
        <div className="card empty">
          <p>Tiada syarikat dikaitkan dengan akaun anda.</p>
          <p className="muted" style={{ marginTop:6 }}>
            Firma setiausaha anda perlu memberi akses sebelum apa-apa muncul di sini.
          </p>
          <button className="btn btn-line" style={{ marginTop:16 }} onClick={api.logKeluar}>Log keluar</button>
        </div>
      </main>
    );
  }

  return (
    <>
      <aside className="am-side">
        <div className="am-brand"><div className="am-seal">S</div><b>Setiausaha</b></div>
        <nav className="am-nav">
          {nav.map((x) => (
            <button key={x.id} data-on={tab === x.id ? "1" : "0"} onClick={() => setTab(x.id)}>
              <span style={{ width:16, textAlign:"center", opacity:.85 }}>{x.g}</span>
              {x.n}{x.lot > 0 && <span className="dot" />}
            </button>
          ))}
        </nav>
        <footer>
          {saya.kakitanganFirma ? "Kakitangan firma" : "Akaun klien"}<br />
          <b style={{ color:"#EDE8F2", fontFamily:"'Public Sans',sans-serif", fontWeight:600 }}>{saya.nama}</b><br />
          <button className="out" onClick={api.logKeluar}>Log keluar</button>
        </footer>
      </aside>

      <main className="am-main">
        {ralat && <div className="err">{ralat}</div>}

        {tab === "home" && (
          <Home saya={saya} co={co} syarikat={syarikat} setCoId={setCoId} d={d}
                perluTtd={perluTtd} belumBayar={belumBayar}
                setSign={setSign} setTab={setTab} setMinta={setMinta} />
        )}
        {tab === "co"  && <Syarikat co={co} syarikat={syarikat} setCoId={setCoId} d={d} />}
        {tab === "svc" && <Servis d={d} setMinta={setMinta} />}
        {tab === "doc" && <Dokumen d={d} saya={saya} setSign={setSign} />}
        {tab === "bil" && <Bil d={d} bayar={setPilihBayar} />}
      </main>

      <nav className="am-tabs">
        {nav.map((x) => (
          <button key={x.id} data-on={tab === x.id ? "1" : "0"} onClick={() => setTab(x.id)}>
            <span className="g">{x.g}</span>{x.n.split(" ")[0]}
          </button>
        ))}
      </nav>

      {sign && <ModalTtd dok={sign} co={co} saya={saya} tutup={() => setSign(null)} simpan={buatTandatangan} />}
      {minta && <ModalMinta item={minta} co={co} tutup={() => setMinta(null)} hantar={hantarPermintaan} />}
      {pilihBayar && (
        <ModalBayar inv={pilihBayar} gerbang={d.gerbang}
                    tutup={() => setPilihBayar(null)} pilih={mulaBayar} />
      )}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

/* ---------------- rangka memuat ---------------- */
function Rangka() {
  return (
    <div className="stack" style={{ gap:12 }}>
      <div className="skel" style={{ width:140, height:11 }} />
      <div className="skel" style={{ width:"70%", height:26 }} />
      <div className="skel" style={{ width:"100%", height:62, marginTop:10 }} />
      <div className="skel" style={{ width:"100%", height:200, marginTop:14 }} />
    </div>
  );
}

/* ---------------- papan pemuka ---------------- */
function Home({ saya, co, syarikat, setCoId, d, perluTtd, belumBayar, setSign, setTab, setMinta }) {
  const seterusnya = d.trek.filter((t) => new Date(t.due_on) > TODAY)[0];
  const namaPendek = saya.nama.split(" ")[0];

  return (
    <>
      <p className="eyebrow">Portal pematuhan</p>
      <h1 style={{ fontSize:30, margin:"8px 0 18px", lineHeight:1.15 }}>
        Hai, {namaPendek}.<br />
        <span style={{ color:"var(--ink-2)", fontWeight:400 }}>
          {d.memuat ? "Memuatkan rekod syarikat…"
            : seterusnya ? `${bezaHari(new Date(seterusnya.due_on))} hari lagi sebelum ${seterusnya.title.toLowerCase()}.`
            : "Tiada tarikh akhir yang tinggal tahun ini."}
        </span>
      </h1>

      <PilihSyarikat co={co} syarikat={syarikat} setCoId={setCoId} />

      <div className="sec"><Trek items={d.trek} memuat={d.memuat} /></div>

      <section className="sec">
        <div className="sec-head">
          <h2>Perlukan tindakan anda</h2>
          <span className="tiny">{perluTtd.length + belumBayar.length} item</span>
        </div>
        <div className="card">
          {!d.memuat && perluTtd.length === 0 && belumBayar.length === 0 && (
            <div className="empty">
              <p>Tiada apa-apa menunggu anda.</p>
              <p className="muted" style={{ marginTop:5 }}>Kami beritahu bila ada dokumen untuk ditandatangani.</p>
            </div>
          )}
          {perluTtd.map((x) => (
            <div className="act" key={x.id}>
              <div className="act-ic" style={{ background:"var(--seal-soft)" }}>🖋</div>
              <div style={{ flex:1, minWidth:0 }}>
                <h3>{x.title}</h3>
                <p className="muted" style={{ marginTop:3 }}>Disediakan {tkh(x.created_at)} · perlu tandatangan pengarah</p>
              </div>
              <button className="btn btn-fill btn-sm" onClick={() => setSign(x)}>Tandatangan</button>
            </div>
          ))}
          {belumBayar.map((b) => (
            <div className="act" key={b.id}>
              <div className="act-ic" style={{ background:"#FBE6E4" }}>₪</div>
              <div style={{ flex:1, minWidth:0 }}>
                <h3>{b.invoice_lines?.[0]?.description || b.number}</h3>
                <p className="muted" style={{ marginTop:3 }}>
                  <span className="mono">{rm(b.total_cents)}</span> · tempoh sehingga {tkh(b.due_on)}
                </p>
              </div>
              <button className="btn btn-line btn-sm" onClick={() => setTab("bil")}>Lihat bil</button>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>Anggar cukai CP204</h2><span className="tiny">Kadar SME, YA {TAHUN}</span></div>
        <Kalkulator />
      </section>

      <section className="sec">
        <div className="sec-head">
          <h2>Minta servis</h2>
          <button className="tiny" onClick={() => setTab("svc")} style={{ textDecoration:"underline" }}>Semua servis</button>
        </div>
        <div className="grid">
          {d.katalog.slice(0, 4).map((s) => <KadServis key={s.id} s={s} pilih={setMinta} />)}
        </div>
      </section>
    </>
  );
}

/* ---------------- trek pematuhan ---------------- */
function Trek({ items, memuat }) {
  const box = useRef(null);
  useEffect(() => { if (box.current) box.current.scrollLeft = box.current.scrollWidth * 0.42; }, [items]);

  if (memuat) return <div className="skel" style={{ height:190, borderRadius:16 }} />;

  if (items.length === 0) {
    return (
      <div className="trek">
        <div className="trek-head"><h2>Trek pematuhan {TAHUN}</h2></div>
        <div className="empty" style={{ color:"#C2B6D2" }}>
          <p style={{ color:"#fff" }}>Belum ada tarikh akhir untuk tahun ini.</p>
          <p style={{ fontSize:13, marginTop:6 }}>
            Firma anda menjananya dengan <span className="mono">seed_compliance_year()</span>.
          </p>
        </div>
      </div>
    );
  }

  const selesai = items.filter((t) => statusTrek(t) === "done").length;

  return (
    <div className="trek">
      <div className="trek-head">
        <h2>Trek pematuhan {TAHUN}</h2>
        <span className="k mono">{selesai} / {items.length} selesai</span>
      </div>
      <div className="trek-scroll" ref={box}>
        <div className="trek-inner">
          <div className="trek-line" />
          {BULAN.map((b, i) => (
            <div className="trek-mon" key={b} style={{ left:`${((i + 0.5) / 12) * 100}%` }}>{b.toUpperCase()}</div>
          ))}
          {TODAY.getFullYear() === TAHUN && (
            <div className="trek-now" style={{ left:`${pos(TODAY)}%` }}><span>HARI INI</span></div>
          )}
          {items.map((t, i) => {
            const atas = i % 2 === 0;
            const w = WARNA[statusTrek(t)];
            const lab = (
              <div className="mk-lab">
                <b>{t.title}</b>
                <span className="mk-date">{tkhPendek(t.due_on)} · {String(t.authority).toUpperCase()}</span>
              </div>
            );
            return (
              <div className={`mk ${atas ? "mk-up" : "mk-dn"}`} key={t.id} style={{ left:`${pos(new Date(t.due_on))}%` }}>
                {atas ? <>{lab}<div className="mk-stem" /><div className="mk-node" style={{ background:w }} /></>
                      : <><div className="mk-node" style={{ background:w }} /><div className="mk-stem" />{lab}</>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- kalkulator CP204 ---------------- */
function Kalkulator() {
  const [txt, setTxt] = useState("320000");
  const nilai = Math.max(0, parseFloat(txt.replace(/[^0-9.]/g, "")) || 0);
  const cukai = useMemo(() => {
    let t = Math.min(nilai, 150000) * 0.15;
    if (nilai > 150000) t += (Math.min(nilai, 600000) - 150000) * 0.17;
    if (nilai > 600000) t += (nilai - 600000) * 0.24;
    return t;
  }, [nilai]);

  return (
    <div className="card pad">
      <label className="field" style={{ marginBottom:16 }}>
        <span>Anggaran pendapatan bercukai bagi tahun taksiran {TAHUN}</span>
        <input className="mono" value={txt} inputMode="decimal" onChange={(e) => setTxt(e.target.value)} />
      </label>
      <div className="kv"><span>Cukai anggaran setahun</span><b className="mono">{rm(cukai * 100)}</b></div>
      <div className="kv"><span>Ansuran bulanan CP204</span><b className="mono">{rm((cukai / 12) * 100)}</b></div>
      <div className="kv"><span>Kadar cukai efektif</span>
        <b className="mono">{nilai ? ((cukai / nilai) * 100).toFixed(1) : "0.0"}%</b></div>
      <p className="muted" style={{ marginTop:14 }}>
        Kadar SME: 15% untuk RM150,000 pertama, 17% sehingga RM600,000, 24% selepas itu. Anggaran anda mesti
        sekurang-kurangnya 85% daripada anggaran tahun sebelumnya. Angka ini panduan sahaja.
      </p>
    </div>
  );
}

/* ---------------- pemilih syarikat ---------------- */
function PilihSyarikat({ co, syarikat, setCoId }) {
  if (!co) return null;
  return (
    <div className="co">
      <div className="co-badge">{inisial(co.name)}</div>
      <div className="stack" style={{ minWidth:0, flex:1 }}>
        <select value={co.id} onChange={(e) => setCoId(e.target.value)}>
          {syarikat.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <span className="tiny mono">
          {co.reg_no} · FYE {co.fye_day} {BULAN_PENUH[co.fye_month - 1]}
        </span>
      </div>
      <span className={`pill ${co.status === "active" ? "p-done" : "p-idle"}`}>
        {co.status === "active" ? "Aktif" : co.status}
      </span>
    </div>
  );
}

/* ---------------- syarikat ---------------- */
const LABEL_ENTITI = { sdn_bhd:"Sendirian Berhad", berhad:"Berhad", llp:"Perkongsian Liabiliti Terhad",
                       enterprise:"Perniagaan Perseorangan", foreign:"Syarikat Asing" };

function Syarikat({ co, syarikat, setCoId, d }) {
  if (!co) return null;
  return (
    <>
      <p className="eyebrow">Rekod statutori</p>
      <h1 style={{ fontSize:27, margin:"8px 0 18px" }}>Syarikat saya</h1>
      <PilihSyarikat co={co} syarikat={syarikat} setCoId={setCoId} />

      <section className="sec">
        <div className="sec-head"><h2>Maklumat syarikat</h2></div>
        <div className="card pad">
          {[["Nama berdaftar", co.name],
            ["Nombor pendaftaran", co.reg_no],
            ["Jenis entiti", LABEL_ENTITI[co.entity] || co.entity],
            ["Tarikh pemerbadanan", co.incorporated_on ? tkh(co.incorporated_on) : "—"],
            ["Tahun kewangan berakhir", `${co.fye_day} ${BULAN_PENUH[co.fye_month - 1]}`],
            ["Modal berbayar", rm(co.paid_up_capital_cents)],
            ["Alamat berdaftar", co.registered_address || "—"]].map(([k, v]) => (
            <div className="kv" key={k}><span>{k}</span><b style={{ textAlign:"right" }}>{v}</b></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>Pengarah dan pemegang saham</h2><span className="tiny">Rekod SSM</span></div>
        <div className="card">
          {d.memuat && <div className="pad"><div className="skel" style={{ width:"60%" }} /></div>}
          {!d.memuat && d.pegawai.length === 0 && (
            <div className="empty"><p>Belum ada pegawai direkodkan.</p></div>
          )}
          {d.pegawai.map((p) => (
            <div className="tr" key={p.id}>
              <div className="co-badge" style={{ background:"#F2EEF7", color:"var(--ink)" }}>{inisial(p.full_name)}</div>
              <div className="stack" style={{ flex:1, minWidth:0 }}>
                <b style={{ fontSize:14.5 }}>{p.full_name}</b>
                <span className="tiny">
                  {p.role === "director" ? "Pengarah" : p.role === "shareholder" ? "Pemegang saham" : "Pemerhati"}
                  {p.share_pct ? ` · ${p.share_pct}%` : ""}
                </span>
              </div>
              <span className="pill p-done">Aktif</span>
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop:10 }}>
          Perubahan pengarah atau pemegang saham perlu difailkan ke SSM dalam 14 hari.
        </p>
      </section>
    </>
  );
}

/* ---------------- servis ---------------- */
function KadServis({ s, pilih }) {
  return (
    <button className="svc" onClick={() => pilih(s)}>
      <h3>{s.name}</h3>
      <p>{s.description}</p>
      <span className="rm">{rm(s.price_cents)}{s.billing === "recurring" ? " / bulan" : ""}</span>
    </button>
  );
}

function Servis({ d, setMinta }) {
  return (
    <>
      <p className="eyebrow">Katalog</p>
      <h1 style={{ fontSize:27, margin:"8px 0 6px" }}>Minta servis</h1>
      <p className="muted" style={{ marginBottom:20, maxWidth:520 }}>
        Pilih servis dan hantar permintaan. Pengurus akaun anda ambil alih dari situ. Harga belum termasuk yuran SSM.
      </p>
      {d.memuat && <div className="skel" style={{ height:120 }} />}
      {!d.memuat && d.katalog.length === 0 && (
        <div className="card empty"><p>Firma anda belum menyediakan katalog servis.</p></div>
      )}
      <div className="grid">{d.katalog.map((s) => <KadServis key={s.id} s={s} pilih={setMinta} />)}</div>
    </>
  );
}

/* ---------------- dokumen ---------------- */
function Dokumen({ d, saya, setSign }) {
  const [tapis, setTapis] = useState("semua");
  const perlu = (x) => x.requires_signature && x.status !== "signed" &&
                       !(x.signatures || []).some((s) => s.user_id === saya.id);
  const senarai = tapis === "perlu" ? d.dok.filter(perlu) : d.dok;

  return (
    <>
      <p className="eyebrow">Peti simpan</p>
      <h1 style={{ fontSize:27, margin:"8px 0 16px" }}>Dokumen</h1>
      <div className="row" style={{ marginBottom:14 }}>
        {[["semua","Semua"],["perlu","Perlu tandatangan"]].map(([k, l]) => (
          <button key={k} className={`btn btn-sm ${tapis === k ? "btn-fill" : "btn-line"}`} onClick={() => setTapis(k)}>{l}</button>
        ))}
      </div>
      <div className="card">
        {d.memuat && <div className="pad"><div className="skel" style={{ width:"70%" }} /></div>}
        {!d.memuat && senarai.length === 0 && (
          <div className="empty">
            <p>{tapis === "perlu" ? "Semua dokumen sudah ditandatangani." : "Peti simpan masih kosong."}</p>
            <p className="muted" style={{ marginTop:5 }}>
              {tapis === "perlu" ? "Tukar ke Semua untuk lihat arkib penuh." : "Dokumen muncul di sini sebaik firma memuat naiknya."}
            </p>
          </div>
        )}
        {senarai.map((x) => {
          const saya_dah = (x.signatures || []).find((s) => s.user_id === saya.id);
          return (
            <div className="tr" key={x.id}>
              <div className="doc-ic">PDF</div>
              <div className="stack" style={{ flex:1, minWidth:0 }}>
                <b style={{ fontSize:14.5 }}>{x.title}</b>
                <span className="tiny">
                  {tkh(x.created_at)}
                  {saya_dah ? ` · anda tandatangan ${tkhPendek(saya_dah.signed_at)}` : ""}
                  {x.status === "signed" ? " · lengkap" : ""}
                </span>
              </div>
              {perlu(x)
                ? <button className="btn btn-fill btn-sm" onClick={() => setSign(x)}>Tandatangan</button>
                : <span className={`pill ${x.status === "signed" ? "p-done" : "p-idle"}`}>
                    {x.status === "signed" ? "Ditandatangani" : "Menunggu lain"}
                  </span>}
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ---------------- bil ---------------- */
const LABEL_INVOIS = { draft:"Draf", issued:"Belum bayar", paid:"Berbayar", overdue:"Lewat tempoh", void:"Batal" };

function Bil({ d, bayar }) {
  const tertunggak = d.bil.filter((b) => b.status === "issued" || b.status === "overdue")
                          .reduce((a, b) => a + b.total_cents, 0);
  return (
    <>
      <p className="eyebrow">Akaun</p>
      <h1 style={{ fontSize:27, margin:"8px 0 16px" }}>Bil</h1>
      <div className="card pad" style={{ background:"var(--ink)", color:"#fff", border:"none", marginBottom:16 }}>
        <p className="eyebrow" style={{ color:"#9E92B2" }}>Jumlah tertunggak</p>
        <p className="mono" style={{ fontSize:31, marginTop:6, fontFamily:"'Fraunces',serif" }}>{rm(tertunggak)}</p>
      </div>
      <div className="card">
        {d.memuat && <div className="pad"><div className="skel" style={{ width:"55%" }} /></div>}
        {!d.memuat && d.bil.length === 0 && (
          <div className="empty"><p>Belum ada invois.</p>
            <p className="muted" style={{ marginTop:5 }}>Invois dijana automatik apabila langganan matang.</p></div>
        )}
        {d.bil.map((b) => (
          <div className="tr" key={b.id}>
            <div className="stack" style={{ flex:1, minWidth:0 }}>
              <b style={{ fontSize:14.5 }}>{b.invoice_lines?.[0]?.description || "Invois"}</b>
              <span className="tiny mono">{b.number} · {tkh(b.due_on)}</span>
            </div>
            <b className="mono" style={{ fontSize:14 }}>{rm(b.total_cents)}</b>
            {b.status === "issued" || b.status === "overdue"
              ? <button className="btn btn-fill btn-sm" onClick={() => bayar(b)}>Bayar</button>
              : <span className="pill p-done">{LABEL_INVOIS[b.status]}</span>}
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- modal e-tandatangan ---------------- */
function ModalTtd({ dok, co, saya, tutup, simpan }) {
  const [nama, setNama] = useState(saya.nama || "");
  const [setuju, setSetuju] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const sedia = nama.trim().length > 2 && setuju && !sibuk;

  return (
    <div className="veil" onClick={tutup}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="pad" style={{ borderBottom:"1px solid var(--line)" }}>
          <p className="eyebrow">E-tandatangan</p>
          <h2 style={{ fontSize:19, marginTop:6 }}>{dok.title}</h2>
          <p className="tiny mono" style={{ marginTop:4 }}>{co.name} · {co.reg_no}</p>
        </div>
        <div className="pad">
          <p className="muted" style={{ marginBottom:16 }}>
            Tandatangan anda direkod dengan cap masa dan dikaitkan dengan akaun {saya.email}.
          </p>
          <label className="field">
            <span>Taip nama penuh anda seperti dalam kad pengenalan</span>
            <input value={nama} onChange={(e) => setNama(e.target.value)} />
          </label>
          <div className="sig-box">
            <div className="sig-ink">{nama || " "}</div>
            <p className="tiny mono" style={{ marginTop:8 }}>
              {tkh(TODAY)} · {TODAY.toTimeString().slice(0, 5)}
            </p>
          </div>
          <label className="row" style={{ marginTop:16, alignItems:"flex-start", gap:9, cursor:"pointer" }}>
            <input type="checkbox" checked={setuju} onChange={(e) => setSetuju(e.target.checked)}
                   style={{ marginTop:3, width:16, height:16, accentColor:"#241A35" }} />
            <span className="muted">Saya seorang pengarah dan saya bersetuju tandatangan elektronik ini mengikat saya.</span>
          </label>
          <div className="row" style={{ marginTop:20, justifyContent:"flex-end" }}>
            <button className="btn btn-line" onClick={tutup}>Batal</button>
            <button className="btn btn-fill" disabled={!sedia}
                    onClick={() => { setSibuk(true); simpan(dok.id, nama.trim()); }}>
              {sibuk ? "Merekod…" : "Tandatangan dokumen"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- modal permintaan servis ---------------- */
function ModalMinta({ item, co, tutup, hantar }) {
  const [nota, setNota] = useState("");
  const [bila, setBila] = useState("Secepat mungkin");
  const [sibuk, setSibuk] = useState(false);

  return (
    <div className="veil" onClick={tutup}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="pad" style={{ borderBottom:"1px solid var(--line)" }}>
          <p className="eyebrow">Permintaan servis</p>
          <h2 style={{ fontSize:19, marginTop:6 }}>{item.name}</h2>
          <p className="tiny mono" style={{ marginTop:4 }}>
            {rm(item.price_cents)}{item.billing === "recurring" ? " / bulan" : ""}
          </p>
        </div>
        <div className="pad">
          <div className="kv"><span>Untuk syarikat</span><b>{co.name}</b></div>
          <label className="field" style={{ marginTop:16 }}>
            <span>Bila anda perlukannya</span>
            <select value={bila} onChange={(e) => setBila(e.target.value)}>
              <option>Secepat mungkin</option>
              <option>Dalam masa 2 minggu</option>
              <option>Bulan depan</option>
              <option>Saya cuma nak tanya harga</option>
            </select>
          </label>
          <label className="field">
            <span>Butiran untuk pasukan (pilihan)</span>
            <textarea rows={3} value={nota} onChange={(e) => setNota(e.target.value)}
                      placeholder="Contoh: nak tambah seorang pengarah dan pindah 20% saham." />
          </label>
          <div className="row" style={{ marginTop:6, justifyContent:"flex-end" }}>
            <button className="btn btn-line" onClick={tutup}>Batal</button>
            <button className="btn btn-fill" disabled={sibuk}
                    onClick={() => { setSibuk(true); hantar(item, bila, nota); }}>
              {sibuk ? "Menghantar…" : "Hantar permintaan"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- modal pilih kaedah bayaran ---------------- */
const IKON_KAEDAH = { fpx:"🏦", card:"💳", ewallet:"📱", crypto:"₿", transfer:"↗" };
const NAMA_KAEDAH = { fpx:"Perbankan internet", card:"Kad kredit atau debit",
                      ewallet:"E-dompet", crypto:"Kripto", transfer:"Pindahan bank" };

function ModalBayar({ inv, gerbang, tutup, pilih }) {
  const [sibuk, setSibuk] = useState(null);

  return (
    <div className="veil" onClick={tutup}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="pad" style={{ borderBottom:"1px solid var(--line)" }}>
          <p className="eyebrow">Bayar invois</p>
          <h2 style={{ fontSize:19, marginTop:6 }}>{rm(inv.total_cents)}</h2>
          <p className="tiny mono" style={{ marginTop:4 }}>{inv.number}</p>
        </div>

        <div className="pad">
          {gerbang.length === 0 && (
            <div className="empty">
              <p>Tiada kaedah bayaran dalam talian.</p>
              <p className="muted" style={{ marginTop:5 }}>
                Firma anda belum mengaktifkan gerbang bayaran. Hubungi mereka untuk arahan pindahan bank.
              </p>
            </div>
          )}

          <div className="stack" style={{ gap:9 }}>
            {gerbang.map((g) => (
              <button key={g.provider} className="bayar-pilihan" disabled={!!sibuk}
                      onClick={() => { setSibuk(g.provider); pilih(inv, g.provider); }}>
                <span className="bayar-ikon">
                  {IKON_KAEDAH[g.methods?.[0]] || "◎"}
                </span>
                <span className="stack" style={{ flex:1, minWidth:0, textAlign:"left" }}>
                  <b style={{ fontSize:14.5 }}>{g.label || g.provider}</b>
                  <span className="tiny">
                    {(g.methods || []).map((m) => NAMA_KAEDAH[m] || m).join(" · ")}
                  </span>
                </span>
                <span className="tiny">{sibuk === g.provider ? "…" : "→"}</span>
              </button>
            ))}
          </div>

          <p className="login-note" style={{ marginTop:16 }}>
            Anda akan dibawa ke laman gerbang untuk melengkapkan bayaran, kemudian kembali ke sini.
            Invois dikemas kini apabila gerbang mengesahkan bayaran, bukan sebaik anda kembali.
          </p>

          <div className="row" style={{ marginTop:14, justifyContent:"flex-end" }}>
            <button className="btn btn-line" onClick={tutup}>Batal</button>
          </div>
        </div>
      </div>
    </div>
  );
}
