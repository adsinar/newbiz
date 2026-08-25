import Nav from "@/components/Nav";
import Kaki from "@/components/Kaki";
import {
  Hero, Servis, Proses, Harga, Testimoni, Soalan, Ajakan, WasapApung,
} from "@/components/Seksyen";

export default function Utama() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Servis />
        <Proses />
        <Harga />
        <Testimoni />
        <Soalan />
        <Ajakan />
      </main>
      <Kaki />
      <WasapApung />
    </>
  );
}
