import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Envio de músicas do painel do artista: até 30 MB (o limite por defeito é 1 MB).
  experimental: { serverActions: { bodySizeLimit: "30mb" } },
  partialPrefetching: true,
  // «semana»: o conteúdo das páginas fica em cache 7 dias; gravar um item novo limpa-o com updateTag(etiqueta).
  cacheLife: { semana: { stale: 300, revalidate: 604800, expire: 2592000 } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
