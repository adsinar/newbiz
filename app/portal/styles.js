export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Public+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

.am *, .am *::before, .am *::after { box-sizing: border-box; }
.am {
  --ink:#241A35; --ink-2:#5A4E6E; --ink-3:#8C82A0;
  --paper:#F6F4F1; --surface:#FFFFFF;
  --seal:#E0A331; --seal-soft:#F7E7C6;
  --jade:#1E7A5E; --ember:#C4443A;
  --line:#E5E0DA; --line-dark:#3B2E51;
  font-family:'Public Sans',system-ui,sans-serif;
  color:var(--ink); background:var(--paper);
  min-height:100vh; display:flex; -webkit-font-smoothing:antialiased;
}
.am h1,.am h2,.am h3 { font-family:'Fraunces',Georgia,serif; font-weight:600; margin:0; letter-spacing:-.01em; }
.am p { margin:0; }
.am button { font-family:inherit; cursor:pointer; border:none; background:none; color:inherit; }
.am .mono { font-family:'IBM Plex Mono',monospace; font-variant-numeric:tabular-nums; }
.am .eyebrow { font-size:11px; letter-spacing:.16em; text-transform:uppercase; color:var(--ink-3); font-weight:600; }

/* ---- rangka ---- */
.am-side { width:232px; flex:0 0 232px; background:var(--ink); color:#EDE8F2; padding:26px 18px; position:sticky; top:0; height:100vh; }
.am-brand { display:flex; align-items:center; gap:10px; margin-bottom:34px; }
.am-seal { width:30px; height:30px; border-radius:50%; background:var(--seal); display:grid; place-items:center;
  font-family:'Fraunces',serif; font-weight:700; color:var(--ink); font-size:15px; }
.am-brand b { font-family:'Fraunces',serif; font-size:17px; letter-spacing:.02em; font-weight:600; }
.am-nav { display:flex; flex-direction:column; gap:2px; }
.am-nav button { display:flex; align-items:center; gap:11px; padding:10px 12px; border-radius:9px;
  font-size:14.5px; color:#B9AECB; text-align:left; width:100%; transition:.15s; }
.am-nav button:hover { background:#2F2345; color:#fff; }
.am-nav button[data-on="1"] { background:#3A2C54; color:#fff; font-weight:600; }
.am-nav .dot { width:6px; height:6px; border-radius:50%; background:var(--seal); margin-left:auto; }
.am-side footer { position:absolute; bottom:24px; left:18px; right:18px; font-size:12px; color:#7E7093; line-height:1.5; }

.am-main { flex:1; min-width:0; padding:36px 34px 90px; max-width:1020px; }
.am-tabs { display:none; }

/* ---- kad ---- */
.card { background:var(--surface); border:1px solid var(--line); border-radius:14px; }
.pad { padding:20px; }
.row { display:flex; align-items:center; gap:12px; }
.between { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.stack { display:flex; flex-direction:column; }
.sec { margin-top:34px; }
.sec-head { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:13px; gap:12px; }
.sec-head h2 { font-size:20px; }
.muted { color:var(--ink-2); font-size:13.5px; line-height:1.55; }
.tiny { font-size:12px; color:var(--ink-3); }

.pill { font-size:11px; font-weight:600; padding:3px 9px; border-radius:99px; letter-spacing:.02em; white-space:nowrap; }
.p-done { background:#E4F1EC; color:var(--jade); }
.p-due  { background:#FBE6E4; color:var(--ember); }
.p-soon { background:var(--seal-soft); color:#93610D; }
.p-idle { background:#EFEBF4; color:var(--ink-2); }

.btn { padding:9px 16px; border-radius:9px; font-size:14px; font-weight:600; transition:.15s; }
.btn-fill { background:var(--ink); color:#fff; }
.btn-fill:hover { background:#3A2C54; }
.btn-line { border:1px solid var(--line); background:var(--surface); }
.btn-line:hover { border-color:var(--ink-3); }
.btn-sm { padding:7px 13px; font-size:13px; }
.btn:disabled { opacity:.45; cursor:not-allowed; }

/* ---- pemilih syarikat ---- */
.co { display:flex; align-items:center; gap:12px; background:var(--surface); border:1px solid var(--line);
  border-radius:12px; padding:11px 14px; }
.co-badge { width:38px; height:38px; border-radius:10px; background:var(--ink); color:var(--seal);
  display:grid; place-items:center; font-family:'Fraunces',serif; font-size:15px; font-weight:600; flex:0 0 38px; }
.co select { border:none; background:none; font-family:'Public Sans',sans-serif; font-size:14.5px; font-weight:600;
  color:var(--ink); padding:0; outline:none; max-width:100%; }

/* ---- TREK PEMATUHAN (elemen tandatangan) ---- */
.trek { background:var(--ink); border-radius:16px; padding:22px 0 0; color:#EDE8F2; overflow:hidden; }
.trek-head { padding:0 22px 4px; display:flex; align-items:baseline; justify-content:space-between; gap:12px; flex-wrap:wrap; }
.trek-head h2 { color:#fff; font-size:19px; }
.trek-head .k { font-size:12px; color:#9E92B2; }
.trek-scroll { overflow-x:auto; overflow-y:hidden; padding:0 22px 18px; -webkit-overflow-scrolling:touch; }
.trek-scroll::-webkit-scrollbar { height:5px; }
.trek-scroll::-webkit-scrollbar-thumb { background:#4A3B66; border-radius:9px; }
.trek-inner { position:relative; min-width:760px; height:186px; margin-top:14px; }
.trek-line { position:absolute; left:0; right:0; top:96px; height:1px; background:#4A3B66; }
.trek-mon { position:absolute; top:96px; transform:translateX(-50%); padding-top:9px; font-size:10.5px; color:#7E7093;
  font-family:'IBM Plex Mono',monospace; letter-spacing:.05em; }
.trek-mon::before { content:''; position:absolute; top:0; left:50%; width:1px; height:5px; background:#4A3B66; }
.trek-now { position:absolute; top:34px; bottom:34px; width:1px; background:var(--seal); }
.trek-now span { position:absolute; top:-21px; left:50%; transform:translateX(-50%); background:var(--seal); color:var(--ink);
  font-size:10px; font-weight:700; padding:2px 7px; border-radius:99px; white-space:nowrap; letter-spacing:.03em; }
.mk { position:absolute; transform:translateX(-50%); width:132px; text-align:center; }
.mk-up { top:16px; } .mk-dn { top:110px; }
.mk-node { width:11px; height:11px; border-radius:50%; margin:0 auto; border:2px solid var(--ink); }
.mk-stem { width:1px; background:#4A3B66; margin:0 auto; height:22px; }
.mk-lab { font-size:11.5px; line-height:1.35; color:#CFC6DC; margin-top:5px; }
.mk-up .mk-lab { margin-top:0; margin-bottom:5px; }
.mk-date { font-family:'IBM Plex Mono',monospace; font-size:10px; color:#7E7093; }
.mk b { display:block; font-weight:600; color:#fff; }

/* ---- tindakan ---- */
.act { display:flex; gap:14px; padding:15px 18px; border-bottom:1px solid var(--line); align-items:flex-start; }
.act:last-child { border-bottom:none; }
.act-ic { width:34px; height:34px; border-radius:9px; display:grid; place-items:center; font-size:15px; flex:0 0 34px; }
.act h3 { font-size:15px; font-family:'Public Sans',sans-serif; font-weight:600; }

/* ---- grid servis ---- */
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(212px,1fr)); gap:12px; }
.svc { text-align:left; padding:17px; border:1px solid var(--line); border-radius:13px; background:var(--surface); transition:.15s; }
.svc:hover { border-color:var(--ink); transform:translateY(-2px); }
.svc .g { font-size:19px; }
.svc h3 { font-size:14.5px; font-family:'Public Sans',sans-serif; font-weight:600; margin:9px 0 4px; }
.svc p { font-size:12.5px; color:var(--ink-2); line-height:1.5; }
.svc .rm { font-family:'IBM Plex Mono',monospace; font-size:12px; color:var(--ink); margin-top:9px; display:block; }

/* ---- jadual ---- */
.tr { display:flex; align-items:center; gap:12px; padding:13px 18px; border-bottom:1px solid var(--line); }
.tr:last-child { border-bottom:none; }
.tr:hover { background:#FBFAF8; }
.doc-ic { width:32px; height:34px; border-radius:5px; background:#F2EEF7; border:1px solid var(--line);
  display:grid; place-items:center; font-size:9px; font-weight:700; color:var(--ink-2); flex:0 0 32px; letter-spacing:.02em; }

/* ---- borang ---- */
.field { display:block; margin-bottom:14px; }
.field span { display:block; font-size:12.5px; font-weight:600; margin-bottom:6px; color:var(--ink-2); }
.field input, .field textarea, .field select {
  width:100%; padding:11px 13px; border:1px solid var(--line); border-radius:9px; font-family:'Public Sans',sans-serif;
  font-size:14.5px; color:var(--ink); background:var(--surface); outline:none; }
.field input:focus, .field textarea:focus, .field select:focus { border-color:var(--ink); }

/* ---- modal ---- */
.veil { position:fixed; inset:0; background:rgba(36,26,53,.55); display:grid; place-items:center; padding:18px; z-index:60;
  animation:fade .18s ease; }
.modal { background:var(--surface); border-radius:16px; width:100%; max-width:520px; max-height:88vh; overflow-y:auto;
  animation:rise .22s cubic-bezier(.2,.9,.3,1); }
@keyframes fade { from{opacity:0} } @keyframes rise { from{opacity:0; transform:translateY(14px)} }
.sig-box { border:1px dashed var(--ink-3); border-radius:10px; padding:22px 16px; text-align:center; background:#FBFAF8; }
.sig-ink { font-family:'Fraunces',serif; font-style:italic; font-size:30px; color:var(--ink); min-height:42px; }

.toast { position:fixed; left:50%; bottom:26px; transform:translateX(-50%); background:var(--ink); color:#fff;
  padding:12px 20px; border-radius:99px; font-size:13.5px; z-index:80; box-shadow:0 8px 26px rgba(36,26,53,.3);
  animation:rise .22s ease; }

.kv { display:flex; justify-content:space-between; gap:14px; padding:11px 0; border-bottom:1px solid var(--line); font-size:14px; }
.kv:last-child { border-bottom:none; }
.kv span:first-child { color:var(--ink-2); }

@media (max-width:860px) {
  .am-side { display:none; }
  .am-main { padding:22px 16px 96px; }
  .am-tabs { display:flex; position:fixed; bottom:0; left:0; right:0; background:var(--ink); z-index:50;
    padding:8px 4px calc(8px + env(safe-area-inset-bottom)); justify-content:space-around; }
  .am-tabs button { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:5px 2px;
    font-size:10px; color:#8B7EA1; }
  .am-tabs button[data-on="1"] { color:var(--seal); }
  .am-tabs .g { font-size:17px; }
  .sec { margin-top:26px; }
}
@media (prefers-reduced-motion:reduce) { .am * { animation:none !important; transition:none !important; } }
.am :focus-visible { outline:2px solid var(--seal); outline-offset:2px; border-radius:6px; }

/* ---- log masuk ---- */
.login { min-height:100vh; width:100%; display:flex; align-items:center; justify-content:center;
  background:var(--ink); padding:24px; }
.login-card { background:var(--surface); border-radius:16px; padding:30px 28px; width:100%; max-width:400px; }
.login-card h1 { font-size:24px; margin:12px 0 6px; }
.login-card .am-seal { width:36px; height:36px; font-size:18px; }
.login-card .muted { margin-bottom:20px; }
.login-note { margin-top:16px; font-size:12.5px; color:var(--ink-3); line-height:1.55; }

/* ---- keadaan memuat dan kosong ---- */
.skel { background:#EDE9E3; border-radius:7px; height:13px; animation:pulse 1.3s ease-in-out infinite; }
@keyframes pulse { 50% { opacity:.45 } }
.empty { padding:30px 20px; text-align:center; }
.empty p:first-child { font-weight:600; font-size:15px; }
.err { background:#FBE6E4; border:1px solid #F0C4C0; color:#8E2F27; padding:12px 14px;
  border-radius:10px; font-size:13.5px; margin-bottom:16px; }
.am-side .out { margin-top:14px; font-size:12.5px; color:#8B7EA1; text-decoration:underline; }

/* ---- pemilih kaedah bayaran ---- */
.bayar-pilihan { display:flex; align-items:center; gap:13px; width:100%; padding:14px 15px;
  border:1px solid var(--line); border-radius:12px; background:var(--surface); transition:.15s; }
.bayar-pilihan:hover:not(:disabled) { border-color:var(--ink); transform:translateX(2px); }
.bayar-pilihan:disabled { opacity:.5; cursor:wait; }
.bayar-ikon { width:38px; height:38px; border-radius:10px; background:#F2EEF7;
  display:grid; place-items:center; font-size:17px; flex:0 0 38px; }

`;
