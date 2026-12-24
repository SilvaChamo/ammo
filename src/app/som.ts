// Lê o som que está a tocar, para as barras o seguirem. O elemento só é ligado depois de o navegador deixar
// o áudio correr: antes disso ficava mudo. Cada elemento só pode ser ligado uma vez.
const analisadores = new WeakMap<HTMLAudioElement, AnalyserNode>();
let contexto: AudioContext | null = null;
export let analisador: AnalyserNode | null = null; // o do elemento que começou a tocar por último

export function ouvirSom(a: HTMLAudioElement) {
  contexto ??= new AudioContext();
  contexto.resume().then(() => {
    let novo = analisadores.get(a);
    if (!novo) {
      novo = contexto!.createAnalyser();
      novo.fftSize = 1024;
      novo.smoothingTimeConstant = 0.6;
      contexto!.createMediaElementSource(a).connect(novo).connect(contexto!.destination);
      analisadores.set(a, novo);
    }
    analisador = novo;
  });
}

// Da esquerda para a direita, um terço de barras para cada grupo (em posições do analisador, cerca de 43 Hz cada):
// baixo (40–250 Hz), voz e instrumentos (250 Hz–2 kHz) e percussão (2–11 kHz).
const ZONAS = [[1, 6], [6, 47], [47, 256]];

// Quanto está um valor entre o mais fraco e o mais forte de há pouco (0 a 1): assim até os agudos, que são fracos,
// fazem o percurso todo.
function percurso() {
  let fraco = 255;
  let forte = 0;
  return (v: number) => {
    fraco = Math.min(v, fraco + 0.8);
    forte = Math.max(v, forte - 0.8);
    return (v - fraco) / Math.max(forte - fraco, 24);
  };
}

// Devolve, a cada chamada, por quanto se multiplica a altura de cada uma das n barras: todas mexem, cada uma com o
// seu som, com o do grupo do seu terço e com a pancada do baixo.
export function criarBarras() {
  const grupos = ZONAS.map(percurso);
  let proprios: ReturnType<typeof percurso>[] = [];
  return (n: number): number[] | null => {
    if (!analisador) return null;
    const som = new Uint8Array(analisador.frequencyBinCount);
    analisador.getByteFrequencyData(som);
    const nivel = ZONAS.map(([de, ate], z) => grupos[z](som.subarray(de, ate).reduce((t, v) => t + v, 0) / (ate - de)));
    if (proprios.length !== n) proprios = Array.from({ length: n }, percurso);
    return proprios.map((proprio, i) => {
      const z = Math.floor((i * 3) / n);
      const [de, ate] = ZONAS[z];
      const bin = de + Math.floor(((i * 3) / n - z) * (ate - de));
      return 0.3 + 0.38 * nivel[0] ** 2 + 0.42 * nivel[z] + 0.38 * proprio(som[bin]);
    });
  };
}
