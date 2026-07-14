"use client";

import { useCallback, useEffect, useState } from "react";
import { usePersisted } from "./store";

export type TimerState = {
  /** epoch (ms) em que o timer termina; null = não está rodando */
  fimEpoch: number | null;
  duracaoMin: number;
  /** segundos restantes enquanto pausado; null = não pausado */
  pausadoRestante: number | null;
  disciplina: string;
  assunto: string;
};

const INICIAL: TimerState = {
  fimEpoch: null,
  duracaoMin: 50,
  pausadoRestante: null,
  disciplina: "",
  assunto: "",
};

type Contexto = { disciplina?: string; assunto?: string };

/**
 * Timer global persistido. O tempo restante é derivado de `fimEpoch - Date.now()`
 * a cada tick — nunca decrementado —, então sobrevive a navegação e reload.
 * Pode ser montado em vários lugares ao mesmo tempo (header + Ciclo).
 */
export function useTimer() {
  const [t, setT, loaded] = usePersisted<TimerState>("timer", INICIAL);
  const [agora, setAgora] = useState(() => Date.now());

  const rodando = t.fimEpoch !== null;

  useEffect(() => {
    if (!rodando) return;
    setAgora(Date.now());
    const id = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(id);
  }, [rodando]);

  const restante =
    t.fimEpoch !== null
      ? Math.max(0, Math.round((t.fimEpoch - agora) / 1000))
      : t.pausadoRestante ?? t.duracaoMin * 60;

  // chegou a zero: encerra (fica parado em 00:00, como o comportamento antigo)
  useEffect(() => {
    if (!rodando || restante > 0) return;
    setT((p) =>
      p.fimEpoch === null ? p : { ...p, fimEpoch: null, pausadoRestante: 0 }
    );
  }, [rodando, restante, setT]);

  const iniciar = useCallback(
    (ctx?: Contexto) =>
      setT((p) => {
        if (p.fimEpoch !== null) return p;
        const segundos =
          p.pausadoRestante && p.pausadoRestante > 0
            ? p.pausadoRestante
            : p.duracaoMin * 60;
        return {
          ...p,
          ...ctx,
          fimEpoch: Date.now() + segundos * 1000,
          pausadoRestante: null,
        };
      }),
    [setT]
  );

  const pausar = useCallback(
    () =>
      setT((p) =>
        p.fimEpoch === null
          ? p
          : {
              ...p,
              pausadoRestante: Math.max(0, Math.round((p.fimEpoch - Date.now()) / 1000)),
              fimEpoch: null,
            }
      ),
    [setT]
  );

  const alternar = useCallback(
    (ctx?: Contexto) => (rodando ? pausar() : iniciar(ctx)),
    [rodando, pausar, iniciar]
  );

  const zerar = useCallback(
    () => setT((p) => ({ ...p, fimEpoch: null, pausadoRestante: null })),
    [setT]
  );

  /** Só muda a duração; não interrompe contagem em andamento (vale a partir do próximo início). */
  const setDuracao = useCallback(
    (min: number) => setT((p) => ({ ...p, duracaoMin: min })),
    [setT]
  );

  return {
    loaded,
    rodando,
    restante,
    duracaoMin: t.duracaoMin,
    disciplina: t.disciplina,
    assunto: t.assunto,
    iniciar,
    pausar,
    alternar,
    zerar,
    setDuracao,
  };
}

export function formatarRestante(restante: number) {
  const mm = String(Math.floor(restante / 60)).padStart(2, "0");
  const ss = String(restante % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}
