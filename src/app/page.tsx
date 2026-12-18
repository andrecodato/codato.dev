import { Agora, Alem, Contato, Ensino, Hero, Laboratorio, Notas, Projetos, Stack, Stats, Trajetoria } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Agora />
      <Projetos />
      <Laboratorio />
      <Ensino />
      <Trajetoria />
      <Stack />
      <Alem />
      <Notas />
      <Contato />
    </>
  );
}
