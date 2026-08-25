import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import * as k from "@/data/kandungan";
const { SYARIKAT } = k;

export const metadata = {
  title: "Terma Perkhidmatan",
  description: `Terma dan syarat penggunaan perkhidmatan ${SYARIKAT.namaPenuh}.`,
  robots: { index: true, follow: true },
};

const DIKEMASKINI = "25 Ogos 2026";   // [GANTI] setiap kali anda menyunting

export default function Terma() {
  return (
    <>
      <Nav k={k} bahasa="ms" />
      <main className="bekas">
        <article className="prosa">
          <h1>Terma Perkhidmatan</h1>
          <p className="tarikh">Dikemas kini pada {DIKEMASKINI}</p>

          <div className="amaran">
            <strong>Nota untuk pemilik laman:</strong> ini rangka kerja umum, bukan nasihat guaman.
            Terma untuk firma setiausaha syarikat menyentuh liabiliti profesional dan kewajipan
            berkanun, jadi minta peguam menyemaknya. Buang kotak ini sebelum melancarkan.
          </div>

          <p>
            Dengan menggunakan {SYARIKAT.laman} atau melantik {SYARIKAT.namaPenuh} untuk
            menyediakan perkhidmatan, anda bersetuju dengan terma di bawah.
          </p>

          <h2>1. Perkhidmatan kami</h2>
          <p>
            Kami menyediakan perkhidmatan setiausaha syarikat, penubuhan syarikat, perakaunan
            dan penyediaan cukai untuk perniagaan di Malaysia. Skop tepat setiap tugasan
            dinyatakan dalam surat pelantikan yang berasingan, yang mengatasi terma umum ini
            jika berlaku percanggahan.
          </p>

          <h2>2. Apa yang bukan perkhidmatan kami</h2>
          <p>
            Kandungan di laman ini bersifat maklumat umum sahaja. Ia <strong>bukan nasihat
            guaman, cukai atau kewangan</strong> dan tidak boleh dijadikan asas keputusan tanpa
            merujuk kepada profesional yang bertauliah untuk situasi khusus anda.
          </p>
          <p>
            Kalkulator dan anggaran di laman ini memberikan angka anggaran. Angka sebenar
            bergantung pada keadaan anda dan disahkan sebelum sebarang pemfailan dibuat.
          </p>

          <h2>3. Tanggungjawab anda</h2>
          <ul>
            <li>Memberikan maklumat yang tepat, lengkap dan tepat pada masanya</li>
            <li>Memberitahu kami tentang perubahan pengarah, pemegang saham atau alamat dalam masa 7 hari</li>
            <li>Menyemak dan menandatangani dokumen sebelum tarikh akhir yang kami maklumkan</li>
            <li>Memastikan aktiviti perniagaan anda mematuhi undang-undang Malaysia</li>
          </ul>
          <p>
            Kami tidak bertanggungjawab atas denda atau penalti yang timbul daripada maklumat
            yang lewat, tidak lengkap atau tidak tepat yang anda berikan.
          </p>

          <h2>4. Yuran dan bayaran</h2>
          <ul>
            <li>Yuran dinyatakan dalam Ringgit Malaysia dan belum termasuk yuran SSM, LHDN dan cukai berkanun lain</li>
            <li>Yuran perkhidmatan berulang dibilkan pada awal setiap tempoh</li>
            <li>Invois perlu dijelaskan dalam masa 30 hari</li>
            <li>Kami boleh menangguhkan perkhidmatan atas akaun yang tertunggak melebihi 60 hari, selepas notis bertulis</li>
            <li>Yuran yang telah dibayar untuk kerja yang telah dimulakan tidak dikembalikan</li>
          </ul>

          <h2>5. Menamatkan perkhidmatan</h2>
          <p>
            Mana-mana pihak boleh menamatkan perkhidmatan dengan notis bertulis 30 hari.
            Apabila tamat, kami akan menyerahkan semua rekod statutori syarikat anda kepada
            anda atau setiausaha pengganti anda, selepas semua yuran tertunggak dijelaskan.
          </p>
          <p>
            Peletakan jawatan sebagai setiausaha syarikat tertakluk kepada Akta Syarikat 2016,
            yang menghendaki notis kepada SSM dan tempoh menunggu berkanun.
          </p>

          <h2>6. Kerahsiaan</h2>
          <p>
            Kami merahsiakan hal ehwal perniagaan anda, kecuali apabila pendedahan dikehendaki
            oleh undang-undang atau pihak berkuasa kawal selia. Kewajipan ini berterusan selepas
            perkhidmatan tamat.
          </p>

          <h2>7. Had liabiliti</h2>
          <p>
            Setakat yang dibenarkan oleh undang-undang, jumlah liabiliti kami bagi mana-mana
            tuntutan adalah terhad kepada yuran yang anda bayar kepada kami dalam tempoh
            12 bulan sebelum kejadian yang menimbulkan tuntutan itu.
          </p>
          <p>
            Kami tidak bertanggungjawab atas kerugian tidak langsung, termasuk kehilangan
            keuntungan, peluang perniagaan atau nama baik.
          </p>
          <p>
            Tiada apa-apa dalam terma ini mengehadkan liabiliti yang tidak boleh dihadkan di
            sisi undang-undang, termasuk penipuan atau salah nyata secara sengaja.
          </p>

          <h2>8. Harta intelek</h2>
          <p>
            Kandungan, reka bentuk dan kod laman ini adalah milik kami. Anda boleh melihat dan
            mencetaknya untuk kegunaan sendiri, tetapi tidak boleh menyalin atau mengedarkannya
            semula tanpa kebenaran bertulis.
          </p>

          <h2>9. Perubahan terma</h2>
          <p>
            Kami boleh mengemas kini terma ini dari semasa ke semasa. Perubahan besar akan
            dimaklumkan melalui e-mel kepada pelanggan aktif sekurang-kurangnya 30 hari
            sebelum ia berkuat kuasa.
          </p>

          <h2>10. Undang-undang yang mentadbir</h2>
          <p>
            Terma ini ditadbir oleh undang-undang Malaysia, dan mahkamah Malaysia mempunyai
            bidang kuasa eksklusif ke atas sebarang pertikaian.
          </p>

          <h2>Hubungi kami</h2>
          <p>
            {SYARIKAT.namaPenuh}<br />
            {SYARIKAT.alamat}<br />
            <a href={`mailto:${SYARIKAT.emel}`}>{SYARIKAT.emel}</a>
          </p>

          <a href="/" className="balik">← Kembali ke laman utama</a>
        </article>
      </main>
      <Kaki k={k} bahasa="ms" />
    </>
  );
}
