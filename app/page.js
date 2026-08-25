import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import { Halaman, WasapApung } from "@/components/Seksyen";
import * as k from "@/data/kandungan";

export const metadata = {
  title: `Daftar Sdn. Bhd. dalam 3 Hari | ${k.SYARIKAT.nama}`,
  description: k.HERO.sub,
  alternates: {
    canonical: "/",
    languages: { "ms-MY": "/", "en-MY": "/en", "x-default": "/" },
  },
  openGraph: { locale: "ms_MY", url: "/", title: k.HERO.tajuk, description: k.HERO.sub },
};

export default function Utama() {
  return (
    <>
      <Nav k={k} bahasa="ms" />
      <Halaman k={k} bahasa="ms" />
      <Kaki k={k} bahasa="ms" />
      <WasapApung k={k} bahasa="ms" />
    </>
  );
}
