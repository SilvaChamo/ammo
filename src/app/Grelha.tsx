import type { Musica } from "./catalogo";
import Video from "./Video";

export default function Grelha({ musicas }: { musicas: Musica[] }) {
  if (!musicas.length) return <p className="mt-10 text-center text-neutral-400">Ainda sem vídeos nesta categoria.</p>;
  return (
    <div className="mt-8 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
      {musicas.map((m) => (
        <Video key={m.id} {...m} />
      ))}
    </div>
  );
}
