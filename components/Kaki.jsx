export default function Kaki({ k, bahasa = "ms" }) {
  const { SYARIKAT, UI } = k;
  const tahun = new Date().getFullYear();
  const en = bahasa === "en";

  return (
    <footer className="kaki">
      <div className="bekas">
        <div className="kaki-grid">
          <div>
            <h4>{SYARIKAT.namaPenuh}</h4>
            <p>{SYARIKAT.tagline}</p>
            <p style={{ marginTop: 10 }}>{UI.noPendaftaran} {SYARIKAT.ssm}</p>
          </div>

          <div>
            <h4>{UI.kakiServis}</h4>
            {UI.nav.map((p) => <a key={p.h} href={p.h}>{p.t}</a>)}
          </div>

          <div>
            <h4>{UI.kakiHubungi}</h4>
            <a href={`tel:${SYARIKAT.telefon}`}>{SYARIKAT.telefonPapar}</a>
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>
            <p>{SYARIKAT.alamat}</p>
            <p>{SYARIKAT.jam}</p>
          </div>
        </div>

        <div className="kaki-bawah">
          <span>© {tahun} {SYARIKAT.namaPenuh}. {UI.hakCipta}</span>
          <span>
            <a href={en ? "/en/privacy" : "/privasi"} style={{ display: "inline" }}>{UI.kakiPrivasi}</a>
            {" · "}
            <a href={en ? "/en/terms" : "/terma"} style={{ display: "inline" }}>{UI.kakiTerma}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
