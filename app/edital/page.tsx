"use client";

import { useState } from "react";
import { CONCURSO } from "@/lib/data";
import { diasAte, formatarBR, uid, usePersisted } from "@/lib/store";

type EditalState = {
  dataPrevista: string;
  publicado: boolean;
  dataProva: string;
  cargo: string;
  link: string;
};

type ItemEdital = { id: string; texto: string; bloco: string };

export default function Edital() {
  const [edital, setEdital] = usePersisted<EditalState>("edital", {
    dataPrevista: CONCURSO.previsaoEdital,
    publicado: false,
    dataProva: "",
    cargo: "",
    link: "",
  });
  const [itens, setItens] = usePersisted<ItemEdital[]>("edital-itens", []);
  const [progresso, setProgresso] = usePersisted<Record<string, boolean>>("progresso", {});
  const [texto, setTexto] = useState("");
  const [bloco, setBloco] = useState("Conhecimentos Específicos");

  /** Cada linha não vazia do conteúdo programático colado vira um item de checklist. */
  const importar = () => {
    const novos = texto
      .split("\n")
      .map((l) => l.replace(/^[\s•\-–*\d.)]+/, "").trim())
      .filter((l) => l.length > 2)
      .map((l) => ({ id: `ed-${uid()}`, texto: l, bloco }));
    if (novos.length === 0) return;
    setItens((all) => [...all, ...novos]);
    setTexto("");
  };

  const blocos = [...new Set(itens.map((i) => i.bloco))];
  const feitos = itens.filter((i) => progresso[i.id]).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Edital</h1>
        <p className="text-sm text-slate-400 mt-1">
          Enquanto não sai, o painel conta os dias pela previsão. Quando sair, cole aqui o
          conteúdo programático: cada linha vira um item de checklist e o painel passa a
          contar para o dia da prova.
        </p>
      </header>

      <section className="card p-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="text-slate-400">Previsão do edital</span>
          <input
            type="date"
            className="input mt-1"
            value={edital.dataPrevista}
            onChange={(e) => setEdital({ ...edital, dataPrevista: e.target.value })}
          />
          <span className="text-xs text-slate-500 mt-1 block">
            {diasAte(edital.dataPrevista)} dias · {formatarBR(edital.dataPrevista)}
          </span>
        </label>
        <label className="text-sm">
          <span className="text-slate-400">Cargo-alvo</span>
          <input
            className="input mt-1"
            value={edital.cargo}
            onChange={(e) => setEdital({ ...edital, cargo: e.target.value })}
            placeholder="Ex.: Professor — Matemática"
          />
        </label>
        <label className="text-sm">
          <span className="text-slate-400">Data da prova</span>
          <input
            type="date"
            className="input mt-1"
            value={edital.dataProva}
            onChange={(e) => setEdital({ ...edital, dataProva: e.target.value })}
          />
        </label>
        <label className="text-sm">
          <span className="text-slate-400">Link do edital (PDF)</span>
          <input
            className="input mt-1"
            value={edital.link}
            onChange={(e) => setEdital({ ...edital, link: e.target.value })}
            placeholder="https://…"
          />
        </label>
        <label className="text-sm flex items-center gap-2 sm:col-span-2">
          <input
            type="checkbox"
            className="size-4 accent-[var(--color-accent)]"
            checked={edital.publicado}
            onChange={(e) => setEdital({ ...edital, publicado: e.target.checked })}
          />
          Edital publicado — usar a data da prova na contagem regressiva do painel
        </label>
      </section>

      <section className="card p-5">
        <h2 className="font-semibold">Importar conteúdo programático</h2>
        <p className="text-sm text-slate-400 mt-1">
          Copie do PDF e cole abaixo — um tópico por linha. Numeração e marcadores são
          removidos automaticamente.
        </p>
        <div className="grid gap-3 mt-3">
          <select className="input sm:w-72" value={bloco} onChange={(e) => setBloco(e.target.value)}>
            {[
              "Conhecimentos Básicos",
              "Conhecimentos Pedagógicos",
              "Legislação",
              "Conhecimentos Específicos",
            ].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <textarea
            className="input min-h-40 font-mono text-xs"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder={"1. Compreensão de textos\n2. Coesão e coerência\n3. …"}
          />
          <button className="btn btn-accent w-fit" onClick={importar}>
            Gerar checklist
          </button>
        </div>
      </section>

      {itens.length > 0 && (
        <section className="card p-5">
          <div className="flex justify-between items-baseline mb-3">
            <h2 className="font-semibold">Checklist do edital</h2>
            <span className="text-sm text-slate-400">
              {feitos}/{itens.length}
            </span>
          </div>
          {blocos.map((b) => (
            <div key={b} className="mb-5">
              <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">{b}</p>
              <ul className="space-y-1.5">
                {itens
                  .filter((i) => i.bloco === b)
                  .map((i) => (
                    <li key={i.id} className="flex items-start gap-2.5 text-sm">
                      <input
                        type="checkbox"
                        checked={!!progresso[i.id]}
                        onChange={() =>
                          setProgresso((p) => ({ ...p, [i.id]: !p[i.id] }))
                        }
                        className="mt-0.5 size-4 accent-[var(--color-accent)]"
                      />
                      <span className={progresso[i.id] ? "text-slate-500 line-through" : ""}>
                        {i.texto}
                      </span>
                      <button
                        className="ml-auto text-xs text-slate-600 hover:text-red-400"
                        onClick={() => setItens((all) => all.filter((x) => x.id !== i.id))}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section className="card p-5 text-sm text-slate-400">
        <h2 className="font-semibold text-white mb-2">Backup</h2>
        <p>
          Tudo fica no navegador. Exporte antes de trocar de máquina ou limpar o cache.
        </p>
        <div className="flex gap-2 mt-3">
          <button className="btn" onClick={exportar}>
            Exportar JSON
          </button>
          <label className="btn cursor-pointer">
            Importar JSON
            <input type="file" accept="application/json" hidden onChange={importarBackup} />
          </label>
        </div>
        <p className="text-xs text-slate-600 mt-3">
          Fonte da previsão:{" "}
          <a className="hover:underline" href={CONCURSO.fonte} target="_blank" rel="noreferrer">
            O Liberal — Concurso Seduc Pará
          </a>
        </p>
      </section>
    </div>
  );
}

function exportar() {
  const dump: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    if (k.startsWith("seduc-pa:")) dump[k] = localStorage.getItem(k);
  }
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" })
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `seduc-pa-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importarBackup(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];
  if (!file) return;
  file.text().then((raw) => {
    try {
      const dump = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(dump)) {
        if (k.startsWith("seduc-pa:")) localStorage.setItem(k, v);
      }
      location.reload();
    } catch {
      alert("Arquivo inválido.");
    }
  });
}
