import Image from "next/image";
import Link from "next/link";
import type { Musica } from "./catalogo";

// O cartão não toca: abre a página do vídeo. dentro: o título e o artista ficam sobre a capa.
export default function Video({ id, titulo, artista, zoom, foco, dentro = false }: Musica & { dentro?: boolean }) {
  return (
    <Link href={`/video/${id}`} className="group block" aria-label={`Ver o vídeo ${titulo}, de ${artista}`}>
      {/* Com o texto dentro, a capa acaba em preto sobre preto: o contorno mostra onde o cartão termina. */}
      <div className={`relative aspect-video overflow-hidden rounded-lg bg-neutral-900 ${dentro ? "after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:border after:border-white/30" : ""}`}>
        <Image
          src={`https://i.ytimg.com/vi/${id}/${zoom ? "maxresdefault" : "hqdefault"}.jpg`}
          alt=""
          fill
          unoptimized
          style={zoom ? { transform: `scale(${zoom})`, transformOrigin: foco } : undefined}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 grid place-items-center bg-black/25 group-hover:bg-black/10">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-black/40">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" className="text-white drop-shadow-lg">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        {dentro && (
          <span className="absolute inset-x-0 bottom-0 block bg-linear-to-t from-black via-black/75 to-transparent px-4 pt-8 pb-3">
            <span className="titulo block truncate text-lg">{titulo}</span>
            <span className="block truncate text-nota text-neutral-300">{artista}</span>
          </span>
        )}
      </div>
      {!dentro && (
        <>
          <p className="titulo mt-3 text-lg">{titulo}</p>
          <p className="text-nota text-neutral-400">{artista}</p>
        </>
      )}
    </Link>
  );
}
