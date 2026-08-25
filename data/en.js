/* ============================================================================
   ENGLISH CONTENT

   Company details (phone, email, SSM number) live in kandungan.js and are
   shared across both languages. Edit them there once, not twice.

   Only translated copy belongs in this file.
   ========================================================================= */

import { SYARIKAT } from "./kandungan";
export { SYARIKAT };

export const HERO = {
  lencana: "Licensed SSM company secretary",
  tajuk: "Your Sdn. Bhd. registered in 3 working days.",
  sub: "We handle SSM, LHDN and every form in between, at a fixed fee. You focus on the business.",
  cta: "WhatsApp us now",
  ctaKedua: "See pricing",
  nota: "We reply within 30 minutes during office hours",
};

export const BUKTI = [
  { angka: "500+",   label: "Companies registered" },
  { angka: "3 days", label: "Average turnaround" },
  { angka: "4.9",    label: "Google rating" },
  { angka: "100%",   label: "Fixed fees, no surprises" },
];

export const SERVIS = [
  { ikon: "🏛", nama: "Sdn. Bhd. incorporation",
    huraian: "Name search, Super Form, Section 17 and first-year secretary. Done in 3 working days.",
    harga: "from RM 1,500", popular: true },
  { ikon: "🖋", nama: "Company secretary",
    huraian: "Annual Return, resolutions, meeting minutes and statutory record keeping.",
    harga: "RM 100 / month" },
  { ikon: "📊", nama: "Accounting & bookkeeping",
    huraian: "Monthly accounts, annual financial statements and audit preparation.",
    harga: "from RM 250 / month" },
  { ikon: "🧾", nama: "Tax & LHDN",
    huraian: "Form C, CP204, CP204A revisions and corporate e-Filing.",
    harga: "from RM 800 / year" },
  { ikon: "👥", nama: "Payroll, EPF & SOCSO",
    huraian: "Payslips, statutory contributions, Form E and EA for your staff.",
    harga: "RM 20 / employee" },
  { ikon: "📍", nama: "Registered address",
    huraian: "Registered office address in KL and handling of official mail.",
    harga: "RM 600 / year" },
];

export const PAKEJ = [
  {
    nama: "Start",
    untuk: "A side business ready to be registered properly",
    harga: "1,500", unit: "one-time",
    isi: [
      "SSM name search and reservation",
      "Full Sdn. Bhd. incorporation",
      "Section 17 certificate",
      "Company constitution",
      "First 3 months of secretary",
    ],
    cta: "Get started",
  },
  {
    nama: "Grow",
    untuk: "An active company that wants compliance handled",
    harga: "350", unit: "per month", popular: true,
    isi: [
      "Everything in Start",
      "Full company secretary",
      "Monthly accounting",
      "SSM Annual Return",
      "CP204 tax estimate",
      "24-hour client portal",
    ],
    cta: "Most popular choice",
  },
  {
    nama: "Complete",
    untuk: "A company with staff and full tax obligations",
    harga: "750", unit: "per month",
    isi: [
      "Everything in Grow",
      "Payroll for up to 10 staff",
      "EPF, SOCSO and PCB",
      "Form C and Form E",
      "Audit preparation",
      "Dedicated account manager",
    ],
    cta: "Talk to us",
  },
];

export const PROSES = [
  { no: "01", tajuk: "WhatsApp us",        teks: "Tell us the company name you want and what the business does. Free, no commitment." },
  { no: "02", tajuk: "We check the name",   teks: "Same-day availability check with SSM, and we suggest alternatives if it's taken." },
  { no: "03", tajuk: "Send your documents", teks: "Director IC copies and an address. All through WhatsApp or email — no office visit needed." },
  { no: "04", tajuk: "Your company is live", teks: "Section 17 certificate and all statutory documents delivered within 3 working days." },
];

export const TESTIMONI = [
  { nama: "Aisyah R.",  perniagaan: "Coffee shop, Sri Petaling",
    teks: "I thought registering a Sdn. Bhd. would be slow and expensive. It took three days, and everything happened over WhatsApp." },
  { nama: "Wei Ming T.", perniagaan: "Design studio, Bangsar",
    teks: "Fixed fee. No hidden charges like my old firm. Every month I know exactly what I'm paying." },
  { nama: "Hafiz I.",   perniagaan: "IT services, Shah Alam",
    teks: "They reminded me about the Annual Return before I had a chance to forget. That's what I'm actually paying for." },
];

export const SOALAN = [
  { s: "How long does it take to register a Sdn. Bhd.?",
    j: "Three working days once documents are complete and SSM approves the name. The name search itself is usually done same day." },
  { s: "How many directors do I need?",
    j: "One is enough. The director must be at least 18 and ordinarily resident in Malaysia. The same person can be the sole shareholder." },
  { s: "Do I need a large paid-up capital?",
    j: "No. A Sdn. Bhd. can be incorporated with paid-up capital as low as RM1. Most clients choose between RM1,000 and RM100,000 depending on bank and tender requirements." },
  { s: "I run a side business. Do I need a Sdn. Bhd.?",
    j: "It depends on your situation. A Sdn. Bhd. gives limited liability and the 15% SME tax rate on the first RM150,000, but it brings annual compliance obligations. For a small operation, an Enterprise may suit you better at first. Tell us your situation and we'll give you an honest read — even if the answer is not yet." },
  { s: "What do I have to do every year after registering?",
    j: "Annual Return to SSM, financial statements, CP204 tax estimate, and Form C to LHDN. We handle all of it and remind you before each deadline." },
  { s: "Can I transfer my company secretary to you?",
    j: "Yes. The handover takes around two weeks and we manage the communication with your existing secretary." },
];

export const UI = {
  nav: [
    { h: "#servis", t: "Services" },
    { h: "#proses", t: "How it works" },
    { h: "#harga",  t: "Pricing" },
    { h: "#soalan", t: "FAQ" },
  ],
  servisEyebrow: "What we do",
  servisTajuk: "One firm for every statutory obligation",
  servisSub: "From day-one registration to annual filings. Fixed fees, no hidden charges.",
  prosesEyebrow: "How it works",
  prosesTajuk: "Four steps, three days, no office visit",
  prosesSub: "Everything happens over WhatsApp. You don't need to take a day off to register a company.",
  hargaEyebrow: "Pricing",
  hargaTajuk: "Fixed fees. You know the cost before you start.",
  hargaSub: "All prices exclude SSM fees and SST where applicable.",
  hargaNota: "Not sure which package fits? WhatsApp us and we'll give you an honest read based on the size and type of your business — even if the answer is that you don't need a Sdn. Bhd. yet.",
  testiEyebrow: "Client feedback",
  testiTajuk: "Real businesses, real people",
  soalanEyebrow: "FAQ",
  soalanTajuk: "What people usually ask",
  ajakanTajuk: "Ready to start?",
  ajakanSub: "WhatsApp us the company name you want. We'll check its availability with SSM the same day, free.",
  ajakanCta: "Check my name",
  kakiServis: "Services",
  kakiHubungi: "Contact",
  kakiPrivasi: "Privacy Policy",
  kakiTerma: "Terms of Service",
  hakCipta: "All rights reserved.",
  noPendaftaran: "Registration No.",
  balik: "← Back to home",
};

/* Mesej WhatsApp yang sudah diisi, dalam Bahasa Inggeris. */
export const WASAP = {
  am:     "Hi, I'd like to ask about company registration.",
  daftar: "Hi, I want to register a Sdn. Bhd. Could you explain the process and pricing?",
  nama:   "Hi, I'd like to check a company name. The name I want is:",
  // {pakej} is replaced with the package name at render time.
  pakej:  "Hi, I'm interested in the {pakej} package. Could you tell me more?",
};
