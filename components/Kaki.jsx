import { SYARIKAT } from "@/data/kandungan";

export default function Kaki() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="kaki">
      <div className="bekas">
        <div className="kaki-grid">
          <div>
            <h4>{SYARIKAT.namaPenuh}</h4>
            <p>{SYARIKAT.tagline}</p>
            <p style={{ marginTop: 10 }}>No. Pendaftaran: {SYARIKAT.ssm}</p>
          </div>

          <div>
            <h4>Servis</h4>
            <a href="#servis">Penubuhan Sdn. Bhd.</a>
            <a href="#servis">Setiausaha syarikat</a>
            <a href="#servis">Perakaunan &amp; cukai</a>
            <a href="#harga">Harga</a>
          </div>

          <div>
            <h4>Hubungi</h4>
            <a href={`tel:${SYARIKAT.telefon}`}>{SYARIKAT.telefonPapar}</a>
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>
            <p>{SYARIKAT.alamat}</p>
            <p>{SYARIKAT.jam}</p>
          </div>
        </div>

        <div className="kaki-bawah">
          <span>© {tahun} {SYARIKAT.namaPenuh}. Hak cipta terpelihara.</span>
          <span>
            <a href="/privasi" style={{ display: "inline" }}>Dasar Privasi</a>
            {" · "}
            <a href="/terma" style={{ display: "inline" }}>Terma Perkhidmatan</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
