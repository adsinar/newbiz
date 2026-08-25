"use client";

import { useState } from "react";
import { rekod, pautanWasap } from "./Jejak";

export default function Nav({ k, bahasa = "ms" }) {
  const [buka, setBuka] = useState(false);
  const { SYARIKAT, UI, WASAP } = k;
  const asas = bahasa === "en" ? "/en" : "/";
  const lain = bahasa === "en" ? "/"   : "/en";

  return (
    <nav className="nav">
      <div className="bekas nav-dalam">
        <a href={asas} className="jenama">New<span>Biz</span></a>

        <button
          className="nav-toggle"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          aria-expanded={buka}
          onClick={() => setBuka(!buka)}
        >
          {buka ? "✕" : "☰"}
        </button>

        <div className={`nav-pautan ${buka ? "buka" : ""}`}>
          {UI.nav.map((p) => (
            <a key={p.h} href={p.h} onClick={() => setBuka(false)}>{p.t}</a>
          ))}
          <a href={lain} className="tukar-bahasa" hrefLang={bahasa === "en" ? "ms" : "en"}>
            {bahasa === "en" ? "BM" : "EN"}
          </a>
        </div>

        <a
          href={pautanWasap(SYARIKAT.whatsapp, WASAP.am)}
          className="btn btn-wasap"
          target="_blank" rel="noopener noreferrer"
          onClick={() => rekod("hubungi_wasap", { lokasi: "nav", bahasa })}
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
