import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import { Halaman, WasapApung } from "@/components/Seksyen";
import * as k from "@/data/en";

export const metadata = {
  title: `Register a Sdn. Bhd. in 3 Days | ${k.SYARIKAT.nama}`,
  description: k.HERO.sub,
  alternates: {
    canonical: "/en",
    languages: { "ms-MY": "/", "en-MY": "/en", "x-default": "/" },
  },
  openGraph: { locale: "en_MY", url: "/en", title: k.HERO.tajuk, description: k.HERO.sub },
};

export default function Home() {
  return (
    <>
      <Nav k={k} bahasa="en" />
      <Halaman k={k} bahasa="en" />
      <Kaki k={k} bahasa="en" />
      <WasapApung k={k} bahasa="en" />
    </>
  );
}
