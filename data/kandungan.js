/* ============================================================================
   SEMUA KANDUNGAN LAMAN ADA DI SINI.
   Untuk menukar teks, harga atau nombor telefon, sunting fail ini sahaja.
   Anda tidak perlu menyentuh fail lain.

   >>> GANTI SEMUA YANG BERTANDA [GANTI] SEBELUM MELANCARKAN <<<
   ========================================================================= */

export const SYARIKAT = {
  nama: "NewBiz",
  namaPenuh: "NewBiz Corporate Services",       // [GANTI] nama berdaftar
  tagline: "Daftar syarikat. Kekal patuh. Tanpa kerenah.",
  ssm: "202401012345",                          // [GANTI] no. pendaftaran
  telefon: "+60123456789",                      // [GANTI] format antarabangsa
  telefonPapar: "012-345 6789",                 // [GANTI]
  whatsapp: "60123456789",                      // [GANTI] tanpa + atau 0 di depan
  emel: "hai@newbiz.my",                        // [GANTI]
  alamat: "Kuala Lumpur, Malaysia",             // [GANTI] alamat penuh
  laman: "https://newbiz.my",
  jam: "Isnin–Jumaat, 9 pagi – 6 petang",
};

/* ---------------------------------------------------------------------------
   HERO
   Bingkai yang digunakan: "daftarkan perniagaan anda dengan betul",
   BUKAN "jana pendapatan". Ini penting untuk kelulusan Google Ads —
   janji pendapatan tergolong dalam kategori yang disekat.
   ------------------------------------------------------------------------ */
export const HERO = {
  lencana: "Setiausaha syarikat berlesen SSM",
  tajuk: "Sdn. Bhd. anda siap didaftarkan dalam 3 hari bekerja.",
  sub: "Kami uruskan SSM, LHDN dan semua kertas kerja pada yuran tetap. Anda fokus pada perniagaan.",
  cta: "WhatsApp kami sekarang",
  ctaKedua: "Lihat harga",
  nota: "Balasan dalam masa 30 minit pada waktu pejabat",
};

/* ---------------------------------------------------------------------------
   BUKTI — angka sebenar sahaja. Jangan reka.
   ------------------------------------------------------------------------ */
export const BUKTI = [
  { angka: "500+",  label: "Syarikat didaftarkan" },      // [GANTI]
  { angka: "3 hari", label: "Purata masa siap" },          // [GANTI]
  { angka: "4.9",   label: "Penilaian Google" },           // [GANTI]
  { angka: "100%",  label: "Yuran tetap, tiada kejutan" },
];

export const SERVIS = [
  {
    ikon: "🏛",
    nama: "Penubuhan Sdn. Bhd.",
    huraian: "Semakan nama, Super Form, Seksyen 17 dan setiausaha tahun pertama. Siap dalam 3 hari bekerja.",
    harga: "dari RM 1,500",
    popular: true,
  },
  {
    ikon: "🖋",
    nama: "Setiausaha syarikat",
    huraian: "Penyata Tahunan, resolusi, minit mesyuarat dan simpanan rekod statutori.",
    harga: "RM 100 / bulan",
  },
  {
    ikon: "📊",
    nama: "Perakaunan & bukukira",
    huraian: "Akaun bulanan, penyata kewangan tahunan dan penyediaan untuk audit.",
    harga: "dari RM 250 / bulan",
  },
  {
    ikon: "🧾",
    nama: "Cukai & LHDN",
    huraian: "Borang C, CP204, pindaan CP204A dan e-Filing untuk syarikat.",
    harga: "dari RM 800 / tahun",
  },
  {
    ikon: "👥",
    nama: "Payroll, EPF & SOCSO",
    huraian: "Slip gaji, caruman berkanun, Borang E dan EA untuk pekerja.",
    harga: "RM 20 / pekerja",
  },
  {
    ikon: "📍",
    nama: "Alamat berdaftar",
    huraian: "Alamat pejabat berdaftar di KL dan pengendalian surat rasmi.",
    harga: "RM 600 / tahun",
  },
];

/* ---------------------------------------------------------------------------
   PAKEJ — tiga pilihan. Yang tengah ditandakan popular.
   ------------------------------------------------------------------------ */
export const PAKEJ = [
  {
    nama: "Mula",
    untuk: "Perniagaan sampingan yang baru nak didaftarkan",
    harga: "1,500",
    unit: "sekali bayar",
    isi: [
      "Semakan dan simpanan nama SSM",
      "Penubuhan Sdn. Bhd. lengkap",
      "Sijil Seksyen 17",
      "Perlembagaan syarikat",
      "Setiausaha 3 bulan pertama",
    ],
    cta: "Mula sekarang",
  },
  {
    nama: "Berkembang",
    untuk: "Syarikat aktif yang mahu semua pematuhan diuruskan",
    harga: "350",
    unit: "sebulan",
    popular: true,
    isi: [
      "Semua dalam pakej Mula",
      "Setiausaha syarikat penuh",
      "Perakaunan bulanan",
      "Penyata Tahunan SSM",
      "Anggaran cukai CP204",
      "Portal klien 24 jam",
    ],
    cta: "Pilihan paling popular",
  },
  {
    nama: "Penuh",
    untuk: "Syarikat dengan pekerja dan keperluan cukai penuh",
    harga: "750",
    unit: "sebulan",
    isi: [
      "Semua dalam pakej Berkembang",
      "Payroll sehingga 10 pekerja",
      "EPF, SOCSO dan PCB",
      "Borang C dan Borang E",
      "Penyediaan audit",
      "Pengurus akaun khusus",
    ],
    cta: "Hubungi kami",
  },
];

export const PROSES = [
  { no: "01", tajuk: "WhatsApp kami",       teks: "Beritahu nama syarikat yang anda mahu dan jenis perniagaan. Percuma, tiada komitmen." },
  { no: "02", tajuk: "Kami semak nama",      teks: "Semakan ketersediaan di SSM pada hari yang sama, dan kami cadangkan alternatif jika perlu." },
  { no: "03", tajuk: "Hantar dokumen",       teks: "Salinan IC pengarah dan alamat. Semua melalui WhatsApp atau e-mel — tiada perlu datang ke pejabat." },
  { no: "04", tajuk: "Syarikat anda siap",   teks: "Sijil Seksyen 17 dan semua dokumen statutori dihantar kepada anda dalam 3 hari bekerja." },
];

/* ---------------------------------------------------------------------------
   TESTIMONI — [GANTI] dengan testimoni sebenar sahaja.
   Testimoni palsu melanggar Akta Perlindungan Pengguna 1999 dan boleh
   menyebabkan iklan Google ditolak.
   ------------------------------------------------------------------------ */
export const TESTIMONI = [
  { nama: "Aisyah R.",  perniagaan: "Kedai kopi, Sri Petaling",
    teks: "Saya ingat nak daftar Sdn. Bhd. ni susah dan mahal. Rupanya tiga hari je siap, dan semua urusan melalui WhatsApp." },
  { nama: "Wei Ming T.", perniagaan: "Studio reka bentuk, Bangsar",
    teks: "Yuran tetap. Tiada caj tersembunyi macam firma lama saya. Setiap bulan saya tahu berapa nak bayar." },
  { nama: "Hafiz I.",   perniagaan: "Perkhidmatan IT, Shah Alam",
    teks: "Mereka ingatkan saya pasal Penyata Tahunan sebelum saya sempat lupa. Itu yang saya bayar sebenarnya." },
];

export const SOALAN = [
  { s: "Berapa lama untuk daftar Sdn. Bhd.?",
    j: "Tiga hari bekerja selepas semua dokumen lengkap dan nama diluluskan SSM. Semakan nama biasanya siap pada hari yang sama." },
  { s: "Berapa ramai pengarah diperlukan?",
    j: "Satu orang sudah memadai. Pengarah mesti berumur 18 tahun ke atas dan bermastautin di Malaysia. Seorang pengarah boleh juga menjadi pemegang saham tunggal." },
  { s: "Perlukah modal berbayar yang besar?",
    j: "Tidak. Sdn. Bhd. boleh ditubuhkan dengan modal berbayar serendah RM1. Kebanyakan klien memilih antara RM1,000 hingga RM100,000 bergantung pada keperluan bank dan tender." },
  { s: "Saya ada perniagaan sampingan. Perlu ke daftar Sdn. Bhd.?",
    j: "Bergantung pada keadaan anda. Sdn. Bhd. memberi liabiliti terhad dan kadar cukai SME 15% untuk RM150,000 pertama, tetapi ia datang dengan kewajipan pematuhan tahunan. Untuk perniagaan kecil, Enterprise mungkin lebih sesuai pada mulanya. Beritahu kami situasi anda dan kami beri pandangan jujur — walaupun jawapannya belum perlu." },
  { s: "Apa yang perlu dibuat setiap tahun selepas daftar?",
    j: "Penyata Tahunan kepada SSM, penyata kewangan, anggaran cukai CP204, dan Borang C kepada LHDN. Kami uruskan semuanya dan ingatkan anda sebelum setiap tarikh akhir." },
  { s: "Boleh saya tukar firma setiausaha kepada anda?",
    j: "Boleh. Proses pemindahan mengambil masa kira-kira dua minggu dan kami uruskan komunikasi dengan setiausaha lama anda." },
];

/* ---------------------------------------------------------------------------
   PENJEJAKAN — biarkan kosong sehingga anda ada ID sebenar.
   Skrip tidak akan dimuatkan jika kosong.
   ------------------------------------------------------------------------ */
export const JEJAK = {
  ga4: "",          // [GANTI] contoh: "G-XXXXXXXXXX"
  metaPixel: "",    // [GANTI] contoh: "1234567890"
  tiktok: "",       // [GANTI]
};

/* ---------------------------------------------------------------------------
   LABEL ANTARA MUKA — supaya kedua-dua bahasa mempunyai bentuk yang sama.
   ------------------------------------------------------------------------ */
export const UI = {
  nav: [
    { h: "#servis", t: "Servis" },
    { h: "#proses", t: "Cara ia berfungsi" },
    { h: "#harga",  t: "Harga" },
    { h: "#soalan", t: "Soalan lazim" },
  ],
  servisEyebrow: "Apa yang kami buat",
  servisTajuk: "Satu firma untuk semua urusan statutori anda",
  servisSub: "Daripada pendaftaran hari pertama sehingga pemfailan tahunan. Yuran tetap, tiada caj tersembunyi.",
  prosesEyebrow: "Cara ia berfungsi",
  prosesTajuk: "Empat langkah, tiga hari, tanpa perlu ke pejabat",
  prosesSub: "Semua urusan melalui WhatsApp. Anda tidak perlu bercuti untuk daftar syarikat.",
  hargaEyebrow: "Harga",
  hargaTajuk: "Yuran tetap. Anda tahu berapa nak bayar sebelum mula.",
  hargaSub: "Semua harga belum termasuk yuran SSM dan SST jika berkenaan.",
  hargaNota: "Tidak pasti pakej mana yang sesuai? WhatsApp kami dan kami beri pandangan jujur berdasarkan saiz dan jenis perniagaan anda \u2014 walaupun jawapannya anda belum perlukan Sdn. Bhd.",
  testiEyebrow: "Kata pelanggan",
  testiTajuk: "Perniagaan sebenar, orang sebenar",
  soalanEyebrow: "Soalan lazim",
  soalanTajuk: "Perkara yang orang selalu tanya",
  ajakanTajuk: "Sedia untuk mula?",
  ajakanSub: "WhatsApp kami nama syarikat yang anda mahu. Kami semak ketersediaannya di SSM pada hari yang sama, percuma.",
  ajakanCta: "Semak nama saya",
  kakiServis: "Servis",
  kakiHubungi: "Hubungi",
  kakiPrivasi: "Dasar Privasi",
  kakiTerma: "Terma Perkhidmatan",
  hakCipta: "Hak cipta terpelihara.",
  noPendaftaran: "No. Pendaftaran:",
  balik: "\u2190 Kembali ke laman utama",
};

export const WASAP = {
  am:     "Hai, saya nak tanya pasal pendaftaran syarikat.",
  daftar: "Hai, saya nak daftar Sdn. Bhd. Boleh terangkan proses dan harga?",
  nama:   "Hai, saya nak semak nama syarikat. Nama yang saya mahu ialah:",
  // {pakej} digantikan dengan nama pakej semasa dipapar.
  pakej:  "Hai, saya berminat dengan pakej {pakej}. Boleh terangkan lanjut?",
};
