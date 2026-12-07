import type { Metadata } from "next";
import Entrar from "./Entrar";

export const metadata: Metadata = { title: "Entrar | AMMO" };

export default function PaginaDeEntrar() {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-[#181818] bg-[radial-gradient(circle_at_50%_0%,rgba(252,209,22,0.18),transparent_60%)] px-6 py-16">
      <Entrar />
    </main>
  );
}
