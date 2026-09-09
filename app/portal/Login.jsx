"use client";

import { useState } from "react";
import { hantarPautanLogMasuk } from "./api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [hantar, setHantar] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [ralat, setRalat] = useState("");

  const masuk = async () => {
    setSibuk(true); setRalat("");
    try {
      await hantarPautanLogMasuk(email.trim());
      setHantar(true);
    } catch (e) {
      setRalat(e.message);
    } finally {
      setSibuk(false);
    }
  };

  return (
    <div className="login">
      <div className="login-card">
        <div className="am-seal">S</div>

        {hantar ? (
          <>
            <h1>Periksa e-mel anda</h1>
            <p className="muted">
              Kami hantar pautan log masuk ke <b>{email}</b>. Buka pautan itu pada peranti ini.
            </p>
            <button className="btn btn-line" onClick={() => setHantar(false)}>Guna e-mel lain</button>
          </>
        ) : (
          <>
            <h1>Masuk ke portal</h1>
            <p className="muted">
              Masukkan e-mel yang firma setiausaha anda gunakan untuk menjemput anda. Tiada kata laluan diperlukan.
            </p>

            {ralat && <div className="err">{ralat}</div>}

            <label className="field">
              <span>Alamat e-mel</span>
              <input
                type="email"
                value={email}
                autoComplete="email"
                placeholder="nama@syarikat.com"
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && email.includes("@") && masuk()}
              />
            </label>

            <button
              className="btn btn-fill"
              style={{ width: "100%" }}
              disabled={sibuk || !email.includes("@")}
              onClick={masuk}
            >
              {sibuk ? "Menghantar…" : "Hantar pautan log masuk"}
            </button>

            <p className="login-note">
              Tiada jemputan lagi? Hubungi firma setiausaha anda. Hanya mereka boleh memberi akses kepada rekod syarikat.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
