import Gerbang from "./Gerbang";
import { SYARIKAT } from "@/data/kandungan";

/* Portal tidak boleh diindeks. Ia di belakang log masuk dan tiada
   nilai carian, jadi kita halang enjin carian daripada merayapnya. */
export const metadata = {
  title: `Portal Klien | ${SYARIKAT.nama}`,
  description: "Log masuk untuk melihat rekod syarikat, dokumen dan invois anda.",
  robots: { index: false, follow: false },
};

export default function Halaman() {
  return <Gerbang />;
}
