"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatarRestante, useTimer } from "@/lib/timer";

/** Contagem no header enquanto o timer roda; também espelha o tempo no título da aba. */
export default function MiniTimer() {
  const { loaded, rodando, restante, disciplina } = useTimer();
  const tempo = formatarRestante(restante);
  const tituloOriginal = useRef<string | null>(null);

  useEffect(() => {
    if (rodando) {
      if (tituloOriginal.current === null) tituloOriginal.current = document.title;
      document.title = `⏱ ${tempo} — Hub SEDUC-PA`;
    } else if (tituloOriginal.current !== null) {
      document.title = tituloOriginal.current;
      tituloOriginal.current = null;
    }
  }, [rodando, tempo]);

  useEffect(
    () => () => {
      if (tituloOriginal.current !== null) document.title = tituloOriginal.current;
    },
    []
  );

  if (!loaded || !rodando) return null;

  return (
    <Link
      href="/ciclo"
      className="ml-auto font-mono text-sm tabular-nums text-[var(--color-accent)] hover:underline whitespace-nowrap"
    >
      ⏱ {tempo}
      {disciplina ? <span className="text-slate-400"> · {disciplina}</span> : null}
    </Link>
  );
}
