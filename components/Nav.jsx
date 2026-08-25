"use client";

import { useState } from "react";
import { SYARIKAT } from "@/data/kandungan";
import { rekod, pautanWasap } from "./Jejak";

const PAUTAN = [
  { h: "#servis", t: "Servis" },
  { h: "#proses", t: "Cara ia berfungsi" },
  { h: "#harga",  t: "Harga" },
  { h: "#soalan", t: "Soalan lazim" },
];

export default function Nav() {
  const [buka, setBuka] = useState(false);

  const wasap = pautanWasap(
    SYARIKAT.whatsapp,
    "Hai, saya nak tanya pasal pendaftaran syarikat.",
  );

  return (
    <nav className="nav">
      <div className="bekas nav-dalam">
        <a href="#" className="jenama">
          New<span>Biz</span>
        </a>

        <button
          className="nav-toggle"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          aria-expanded={buka}
          onClick={() => setBuka(!buka)}
        >
          {buka ? "✕" : "☰"}
        </button>

        <div className={`nav-pautan ${buka ? "buka" : ""}`}>
          {PAUTAN.map((p) => (
            <a key={p.h} href={p.h} onClick={() => setBuka(false)}>{p.t}</a>
          ))}
        </div>

        <a
          href={wasap}
          className="btn btn-wasap"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => rekod("hubungi_wasap", { lokasi: "nav" })}
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
