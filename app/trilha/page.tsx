"use client";

import { TRILHA } from "@/lib/data";
import { usePersisted } from "@/lib/store";

export default function Trilha() {
  const [progresso, setProgresso] = usePersisted<Record<string, boolean>>("progresso", {});
  const [extras, setExtras] = usePersisted<{ id: string; disciplina: string; nome: string }[]>(
    "topicos-extras",
    []
  );

  const alternar = (id: string) =>
    setProgresso((p) => ({ ...p, [id]: !p[id] }));

  const adicionar = (disciplinaId: string, form: HTMLFormElement) => {
    const campo = form.elements.namedItem("nome") as HTMLInputElement;
    const nome = campo.value.trim();
    if (!nome) return;
    setExtras((e) => [
      ...e,
      { id: `x-${disciplinaId}-${Date.now()}`, disciplina: disciplinaId, nome },
    ]);
    form.reset();
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Trilha pré-edital</h1>
        <p className="text-sm text-slate-400 mt-1">
          Marque o que já dominou. Tópicos com prioridade 1 são os de maior recorrência —
          comece por eles. Você pode adicionar tópicos próprios em cada disciplina.
        </p>
      </header>

      {TRILHA.map((d) => {
        const meus = extras.filter((e) => e.disciplina === d.id);
        const itens = [...d.topicos, ...meus.map((m) => ({ id: m.id, nome: m.nome }))];
        const feitos = itens.filter((t) => progresso[t.id]).length;
        const pct = itens.length ? Math.round((feitos / itens.length) * 100) : 0;

        return (
          <section key={d.id} className="card p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold">
                {d.nome}{" "}
                <span className="ml-2 text-xs rounded px-1.5 py-0.5 bg-[#1c2b47] text-slate-300">
                  prioridade {d.prioridade}
                </span>
              </h2>
              <span className="text-sm text-slate-400">
                {feitos}/{itens.length} · {pct}%
              </span>
            </div>

            <div className="h-1.5 rounded bg-[#1b2942] mt-3 overflow-hidden">
              <div
                className="h-full bg-[var(--color-accent)] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>

            <ul className="mt-4 space-y-1.5">
              {itens.map((t) => (
                <li key={t.id}>
                  <label className="flex items-start gap-2.5 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!progresso[t.id]}
                      onChange={() => alternar(t.id)}
                      className="mt-0.5 size-4 accent-[var(--color-accent)]"
                    />
                    <span className={progresso[t.id] ? "text-slate-500 line-through" : ""}>
                      {t.nome}
                    </span>
                  </label>
                </li>
              ))}
            </ul>

            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                adicionar(d.id, e.currentTarget);
              }}
            >
              <input name="nome" className="input" placeholder="Adicionar tópico…" />
              <button className="btn shrink-0">Add</button>
            </form>
          </section>
        );
      })}
    </div>
  );
}
