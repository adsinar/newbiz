"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { getSaya } from "./api";
import { CSS } from "./styles";
import Login from "./Login";
import Portal from "./Portal";

/* Halaman /portal.
   Ia dilindungi sepenuhnya di pihak klien: tiada data dipaparkan sehingga
   Supabase mengesahkan sesi, dan RLS di pangkalan data menghalang capaian
   walaupun seseorang memintas antara muka ini. */

export default function HalamanPortal() {
  const [sesi, setSesi] = useState(undefined);   // undefined = masih memeriksa
  const [saya, setSaya] = useState(null);
  const [ralat, setRalat] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSesi(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSesi(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!sesi) { setSaya(null); return; }
    getSaya()
      .then(setSaya)
      .catch((e) => setRalat(e.message));
  }, [sesi]);

  if (sesi === undefined) {
    return (
      <div className="am">
        <style>{CSS}</style>
        <div className="login">
          <div className="login-card">
            <div className="skel" style={{ width: "60%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (!sesi) {
    return (
      <div className="am">
        <style>{CSS}</style>
        <Login />
      </div>
    );
  }

  return (
    <div className="am">
      <style>{CSS}</style>
      {ralat && (
        <main className="am-main">
          <div className="err">{ralat}</div>
        </main>
      )}
      {!ralat && saya && <Portal saya={saya} />}
      {!ralat && !saya && (
        <main className="am-main">
          <div className="skel" style={{ width: 220 }} />
        </main>
      )}
    </div>
  );
}
