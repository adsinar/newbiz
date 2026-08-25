import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import * as k from "@/data/kandungan";
const { SYARIKAT } = k;

export const metadata = {
  title: "Dasar Privasi",
  description: `Bagaimana ${SYARIKAT.namaPenuh} mengumpul, menggunakan dan melindungi data peribadi anda di bawah Akta Perlindungan Data Peribadi 2010.`,
  robots: { index: true, follow: true },
};

const DIKEMASKINI = "25 Ogos 2026";   // [GANTI] setiap kali anda menyunting

export default function Privasi() {
  return (
    <>
      <Nav k={k} bahasa="ms" />
      <main className="bekas">
        <article className="prosa">
          <h1>Dasar Privasi</h1>
          <p className="tarikh">Dikemas kini pada {DIKEMASKINI}</p>

          <div className="amaran">
            <strong>Nota untuk pemilik laman:</strong> ini rangka kerja, bukan nasihat guaman.
            Minta peguam menyemaknya sebelum anda bergantung padanya, terutamanya jika anda
            memproses data pelanggan bagi pihak firma lain. Buang kotak ini sebelum melancarkan.
          </div>

          <p>
            {SYARIKAT.namaPenuh} (&quot;kami&quot;) menghormati privasi anda. Dasar ini menerangkan
            data peribadi yang kami kumpul melalui {SYARIKAT.laman}, sebab kami mengumpulnya,
            dan hak anda ke atasnya di bawah <strong>Akta Perlindungan Data Peribadi 2010 (PDPA)</strong>.
          </p>

          <h2>Data yang kami kumpul</h2>
          <p>Kami mengumpul data yang anda berikan secara langsung:</p>
          <ul>
            <li>Nama, nombor telefon dan alamat e-mel apabila anda menghubungi kami</li>
            <li>Nama syarikat dan butiran perniagaan untuk semakan nama SSM</li>
            <li>Nombor kad pengenalan dan alamat pengarah, apabila anda melantik kami untuk pendaftaran syarikat</li>
            <li>Rekod kewangan dan cukai, apabila anda menggunakan perkhidmatan perakaunan kami</li>
          </ul>
          <p>Kami juga mengumpul data teknikal secara automatik:</p>
          <ul>
            <li>Alamat IP, jenis pelayar dan peranti</li>
            <li>Halaman yang dilawati dan tempoh lawatan</li>
            <li>Sumber rujukan, termasuk iklan yang anda klik</li>
          </ul>

          <h2>Mengapa kami mengumpulnya</h2>
          <ul>
            <li><strong>Menyediakan perkhidmatan</strong> — memfailkan dokumen kepada SSM, LHDN, KWSP dan PERKESO bagi pihak anda</li>
            <li><strong>Berkomunikasi</strong> — menjawab pertanyaan dan mengingatkan anda tentang tarikh akhir statutori</li>
            <li><strong>Kewajipan undang-undang</strong> — Akta Syarikat 2016 dan Akta Cukai Pendapatan 1967 menghendaki kami menyimpan rekod tertentu</li>
            <li><strong>Menambah baik laman</strong> — memahami halaman mana yang berguna kepada pelawat</li>
          </ul>

          <h2>Kuki dan alat penjejakan</h2>
          <p>
            Laman ini menggunakan alat pihak ketiga untuk memahami dari mana pelawat datang dan
            halaman mana yang berkesan. Alat ini menetapkan kuki pada peranti anda:
          </p>
          <ul>
            <li><strong>Google Analytics</strong> — statistik lawatan tanpa nama</li>
            <li><strong>Meta Pixel</strong> — mengukur keberkesanan iklan Facebook dan Instagram</li>
            <li><strong>TikTok Pixel</strong> — mengukur keberkesanan iklan TikTok</li>
          </ul>
          <p>
            Anda boleh menyekat kuki melalui tetapan pelayar anda. Laman ini tetap berfungsi
            sepenuhnya tanpa kuki penjejakan.
          </p>

          <h2>Siapa yang boleh melihat data anda</h2>
          <p>Kami tidak menjual data peribadi anda. Kami berkongsi dengannya hanya dengan:</p>
          <ul>
            <li>Pihak berkuasa kerajaan yang berkaitan — SSM, LHDN, KWSP, PERKESO — semata-mata untuk memfailkan bagi pihak anda</li>
            <li>Pembekal perkhidmatan yang membantu kami beroperasi, seperti hos laman web dan gerbang bayaran</li>
            <li>Pihak berkuasa penguatkuasaan undang-undang, apabila dikehendaki oleh undang-undang</li>
          </ul>

          <h2>Berapa lama kami menyimpannya</h2>
          <p>
            Rekod perniagaan dan perakaunan disimpan selama <strong>tujuh tahun</strong>, seperti
            yang dikehendaki oleh Akta Cukai Pendapatan 1967. Rekod statutori syarikat disimpan
            selagi kami bertindak sebagai setiausaha anda, dan tujuh tahun selepas itu. Pertanyaan
            yang tidak menjadi pelanggan dipadam selepas dua tahun.
          </p>

          <h2>Hak anda di bawah PDPA</h2>
          <ul>
            <li>Meminta salinan data peribadi yang kami pegang tentang anda</li>
            <li>Meminta pembetulan data yang tidak tepat</li>
            <li>Menarik balik kebenaran untuk komunikasi pemasaran</li>
            <li>Meminta pemadaman, tertakluk kepada tempoh penyimpanan berkanun di atas</li>
          </ul>
          <p>
            Untuk melaksanakan mana-mana hak ini, e-mel kami di{" "}
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>. Kami akan membalas dalam
            masa 21 hari, seperti yang dikehendaki oleh PDPA.
          </p>

          <h2>Keselamatan</h2>
          <p>
            Data dihantar melalui sambungan tersulit (HTTPS) dan disimpan pada pelayan dengan
            akses terhad. Namun, tiada sistem dalam talian yang selamat sepenuhnya, dan kami
            tidak boleh menjamin keselamatan mutlak.
          </p>

          <h2>Hubungi kami</h2>
          <p>
            {SYARIKAT.namaPenuh}<br />
            {SYARIKAT.alamat}<br />
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a><br />
            <a href={`tel:${SYARIKAT.telefon}`}>{SYARIKAT.telefonPapar}</a>
          </p>

          <a href="/" className="balik">← Kembali ke laman utama</a>
        </article>
      </main>
      <Kaki k={k} bahasa="ms" />
    </>
  );
}
