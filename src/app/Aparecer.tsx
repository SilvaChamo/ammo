"use client";

import { useEffect } from "react";

// Como no Spotify for Artists: os textos abaixo do ecrã surgem esbatendo quando lá se chega, uma só vez.
export default function Aparecer() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Só os que ainda não se vêem: sem JavaScript, ou já à vista, nada fica escondido.
    const textos = [...document.querySelectorAll<HTMLElement>("main > :not(:first-child) :is(h2, h3, p, li):not([data-slide], [data-slide] *)")].filter((e) => e.getBoundingClientRect().top > innerHeight);
    const vigia = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          if (!isIntersecting) continue;
          target.classList.remove("opacity-0");
          vigia.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    for (const e of textos) {
      e.classList.add("opacity-0");
      // A transição só entra depois de escondido, para o texto não se ver a apagar.
      requestAnimationFrame(() => e.classList.add("transition-opacity", "delay-300", "duration-700"));
      vigia.observe(e);
    }
    return () => {
      vigia.disconnect();
      for (const e of textos) e.classList.remove("opacity-0", "transition-opacity", "delay-300", "duration-700");
    };
  }, []);
  return null;
}
