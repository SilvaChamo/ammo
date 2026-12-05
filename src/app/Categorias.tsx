import { CATEGORIAS, MUSICAS } from "./catalogo";
import Grelha from "./Grelha";
import Pilulas from "./Pilulas";
import { SO_AUDIO } from "./so-audio";

// Só vídeos; categoria sem nenhum não aparece.
export default function Categorias() {
  const paineis = CATEGORIAS.map((c) => [c, MUSICAS[c].filter((v) => !SO_AUDIO.has(v.id))] as const).filter(([, videos]) => videos.length);
  return <Pilulas paineis={Object.fromEntries(paineis.map(([c, videos]) => [c, <Grelha key={c} musicas={videos} />]))} />;
}
