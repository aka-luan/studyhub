"use client";

import { useCallback, useEffect, useState } from "react";

const PREFIX = "seduc-pa:";
const SYNC = "seduc-pa:sync";

type SyncDetail = { key: string; value: unknown };

/**
 * Estado persistido em localStorage. Retorna `loaded` para evitar flash de hidratação.
 * Instâncias com a mesma `key` (ex.: timer no header e no Ciclo) ficam sincronizadas
 * via evento — o `storage` nativo não dispara na própria aba.
 */
export function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // storage indisponível ou JSON corrompido: segue com o valor inicial
    }
    setLoaded(true);

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<SyncDetail>).detail;
      if (detail?.key === key) setValue(detail.value as T);
    };
    window.addEventListener(SYNC, onSync);
    return () => window.removeEventListener(SYNC, onSync);
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          localStorage.setItem(PREFIX + key, JSON.stringify(resolved));
        } catch {
          // cota estourada: mantém em memória
        }
        // microtask: não pode disparar setState de outros componentes durante o render
        queueMicrotask(() =>
          window.dispatchEvent(
            new CustomEvent<SyncDetail>(SYNC, { detail: { key, value: resolved } })
          )
        );
        return resolved;
      });
    },
    [key]
  );

  return [value, update, loaded] as const;
}

export type Sessao = {
  id: string;
  disciplina: string;
  minutos: number;
  data: string; // ISO date (YYYY-MM-DD)
  acertos?: number;
  total?: number;
};

export type Revisao = {
  id: string;
  assunto: string;
  disciplina: string;
  criadaEm: string; // YYYY-MM-DD
  ciclo: number; // 0 = D+1, 1 = D+7, 2 = D+30
  proxima: string; // YYYY-MM-DD
  concluida: boolean;
};

export const hoje = () => new Date().toISOString().slice(0, 10);

export function addDias(iso: string, dias: number) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}

export function diasAte(iso: string) {
  const alvo = new Date(iso + "T12:00:00").getTime();
  const agora = new Date(hoje() + "T12:00:00").getTime();
  return Math.round((alvo - agora) / 86_400_000);
}

export function formatarBR(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export const uid = () => Math.random().toString(36).slice(2, 10);
