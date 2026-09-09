import { supabase } from "./supabase";

/* Setiap pertanyaan di sini bergantung pada RLS untuk penapisan.
   Kita tidak pernah menghantar firm_id sebagai penapis keselamatan —
   Postgres yang memutuskan baris mana yang kelihatan. */

const lempar = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

/* ---------- identiti ---------- */

export async function getSaya() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const profil = lempar(
    await supabase.from("profiles").select("id, full_name, email").eq("id", user.id).maybeSingle()
  );

  const keahlian = lempar(
    await supabase.from("firm_members").select("firm_id, role, firms(name)").eq("user_id", user.id)
  );

  return {
    id: user.id,
    email: user.email,
    nama: profil?.full_name || user.email,
    kakitanganFirma: keahlian.length > 0,
    firma: keahlian[0] || null,
  };
}

/* ---------- syarikat ---------- */

export async function senaraiSyarikat() {
  return lempar(
    await supabase
      .from("companies")
      .select("id, firm_id, name, reg_no, entity, incorporated_on, fye_month, fye_day, registered_address, paid_up_capital_cents, status")
      .order("name")
  );
}

export async function pegawai(companyId) {
  return lempar(
    await supabase
      .from("officers")
      .select("id, full_name, role, shares, share_pct, appointed_on")
      .eq("company_id", companyId)
      .is("resigned_on", null)
      .order("appointed_on")
  );
}

/* ---------- pematuhan ---------- */

export async function pematuhan(companyId, tahun) {
  return lempar(
    await supabase
      .from("compliance_items")
      .select("id, title, authority, due_on, status, completed_on")
      .eq("company_id", companyId)
      .gte("due_on", `${tahun}-01-01`)
      .lte("due_on", `${tahun}-12-31`)
      .order("due_on")
  );
}

/* ---------- dokumen ---------- */

export async function dokumen(companyId) {
  return lempar(
    await supabase
      .from("documents")
      .select("id, title, doc_type, status, requires_signature, created_at, signatures(user_id, signer_name, signed_at)")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
  );
}

export async function tandatangan(documentId, namaPenandatangan, userId) {
  return lempar(
    await supabase
      .from("signatures")
      .insert({ document_id: documentId, user_id: userId, signer_name: namaPenandatangan })
      .select()
      .single()
  );
  // Pencetus pangkalan data menukar status dokumen kepada 'signed'
  // sebaik sahaja semua pengarah aktif telah menandatangani.
}

export async function pautanMuatTurun(storagePath) {
  const { data, error } = await supabase.storage
    .from("documents")
    .createSignedUrl(storagePath, 60);
  if (error) throw new Error(error.message);
  return data.signedUrl;
}

/* ---------- servis ---------- */

export async function katalog(firmId) {
  return lempar(
    await supabase
      .from("service_catalog")
      .select("id, code, name, description, price_cents, billing")
      .eq("firm_id", firmId)
      .eq("active", true)
      .order("price_cents")
  );
}

export async function mintaServis({ companyId, catalogId, userId, bila, nota }) {
  return lempar(
    await supabase
      .from("service_requests")
      .insert({
        company_id: companyId,
        catalog_id: catalogId,
        requested_by: userId,
        needed_by: bila,
        notes: nota,
        status: "submitted",
      })
      .select()
      .single()
  );
}

export async function permintaanSaya(companyId) {
  return lempar(
    await supabase
      .from("service_requests")
      .select("id, status, notes, needed_by, created_at, service_catalog(name)")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
      .limit(10)
  );
}

/* ---------- bil ---------- */

export async function invois(companyId) {
  return lempar(
    await supabase
      .from("invoices")
      .select("id, number, issued_on, due_on, status, total_cents, invoice_lines(description, amount_cents)")
      .eq("company_id", companyId)
      .order("issued_on", { ascending: false })
  );
}

export async function senaraiGerbang(firmId) {
  return lempar(
    await supabase
      .from("v_gerbang_tersedia")
      .select("provider, label, methods, sort_order")
      .eq("firm_id", firmId)
      .order("sort_order")
  );
}

export async function bayar(invoiceId, provider) {
  // Kunci pedagang kekal di pelayan. Pelayar hanya menerima URL.
  const { data, error } = await supabase.functions.invoke("create-checkout", {
    body: { invoice_id: invoiceId, provider },
  });
  if (error) throw new Error(error.message);
  if (data?.error) throw new Error(data.error);
  if (!data?.url) throw new Error("Gerbang bayaran tidak memulangkan pautan");

  window.location.href = data.url;
}

/* Memeriksa status sebenar selepas pengguna kembali dari gerbang.
   Kita tidak mempercayai parameter URL — kita bertanya kepada pangkalan data. */
export async function statusPercubaan(localRef) {
  return lempar(
    await supabase
      .from("payment_attempts")
      .select("local_ref, status, provider, amount_cents")
      .eq("local_ref", localRef)
      .maybeSingle()
  );
}

/* Dipanggil sekali semasa portal dimuatkan. */
export function semakKepulanganBayaran() {
  const q = new URLSearchParams(window.location.search);
  const hasil = q.get("bayar");
  if (!hasil) return null;

  const ref = q.get("ref");
  window.history.replaceState({}, "", window.location.pathname);

  if (hasil === "batal") {
    return { jenis: "batal", ref, mesej: "Bayaran dibatalkan. Invois masih tertunggak." };
  }
  // 'kembali' bermakna pengguna telah pulang, bukan bahawa bayaran berjaya.
  // Panggilan balik gerbang yang menentukan itu.
  return { jenis: "kembali", ref, mesej: "Mengesahkan bayaran anda…" };
}

/* ---------- masuk dan keluar ---------- */

export async function hantarPautanLogMasuk(email) {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin + "/portal" },
  });
  if (error) throw new Error(error.message);
}

export async function logKeluar() {
  await supabase.auth.signOut();
}
