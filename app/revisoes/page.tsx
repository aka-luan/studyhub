"use client";

import { useState } from "react";
import { INTERVALOS_REVISAO, TRILHA } from "@/lib/data";
import { Revisao, addDias, formatarBR, hoje, uid, usePersisted } from "@/lib/store";

export default function Revisoes() {
  const [revisoes, setRevisoes] = usePersisted<Revisao[]>("revisoes", []);
  const [assunto, setAssunto] = useState("");
  const [disciplina, setDisciplina] = useState(TRILHA[0].nome);

  const concluir = (r: Revisao) =>
    setRevisoes((all) =>
      all.map((x) => {
        if (x.id !== r.id) return x;
        const proximoCiclo = x.ciclo + 1;
        if (proximoCiclo >= INTERVALOS_REVISAO.length) {
          return { ...x, concluida: true };
        }
        return {
          ...x,
          ciclo: proximoCiclo,
          proxima: addDias(hoje(), INTERVALOS_REVISAO[proximoCiclo]),
        };
      })
    );

  const adicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assunto.trim()) return;
    setRevisoes((all) => [
      {
        id: uid(),
        assunto: assunto.trim(),
        disciplina,
        criadaEm: hoje(),
        ciclo: 0,
        proxima: addDias(hoje(), INTERVALOS_REVISAO[0]),
        concluida: false,
      },
      ...all,
    ]);
    setAssunto("");
  };

  const pendentes = revisoes.filter((r) => !r.concluida);
  const vencidas = pendentes.filter((r) => r.proxima <= hoje());
  const futuras = pendentes
    .filter((r) => r.proxima > hoje())
    .sort((a, b) => a.proxima.localeCompare(b.proxima));
  const encerradas = revisoes.filter((r) => r.concluida);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Revisão espaçada</h1>
        <p className="text-sm text-slate-400 mt-1">
          Cada assunto é revisado em D+1, D+7 e D+30. Ao concluir uma revisão, a próxima é
          agendada sozinha.
        </p>
      </header>

      <form onSubmit={adicionar} className="card p-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          className="input"
          value={assunto}
          onChange={(e) => setAssunto(e.target.value)}
          placeholder="Assunto estudado…"
        />
        <select
          className="input sm:w-56"
          value={disciplina}
          onChange={(e) => setDisciplina(e.target.value)}
        >
          {TRILHA.map((d) => (
            <option key={d.id} value={d.nome}>
              {d.nome}
            </option>
          ))}
        </select>
        <button className="btn btn-accent">Agendar</button>
      </form>

      <Bloco titulo={`Vencidas (${vencidas.length})`} vazio="Nada atrasado.">
        {vencidas.map((r) => (
          <Item key={r.id} r={r} atrasada onConcluir={() => concluir(r)} onRemover={() => setRevisoes((a) => a.filter((x) => x.id !== r.id))} />
        ))}
      </Bloco>

      <Bloco titulo={`Agendadas (${futuras.length})`} vazio="Sem revisões futuras.">
        {futuras.map((r) => (
          <Item key={r.id} r={r} onConcluir={() => concluir(r)} onRemover={() => setRevisoes((a) => a.filter((x) => x.id !== r.id))} />
        ))}
      </Bloco>

      {encerradas.length > 0 && (
        <Bloco titulo={`Ciclo completo (${encerradas.length})`} vazio="">
          {encerradas.map((r) => (
            <li key={r.id} className="py-2 text-sm text-slate-500 flex justify-between">
              <span className="line-through">{r.assunto}</span>
              <span>{r.disciplina}</span>
            </li>
          ))}
        </Bloco>
      )}
    </div>
  );
}

function Bloco({
  titulo,
  vazio,
  children,
}: {
  titulo: string;
  vazio: string;
  children: React.ReactNode;
}) {
  const temItens = Array.isArray(children) ? children.length > 0 : !!children;
  return (
    <section className="card p-5">
      <h2 className="font-semibold mb-2">{titulo}</h2>
      {temItens ? (
        <ul className="divide-y divide-[var(--color-line)]">{children}</ul>
      ) : (
        <p className="text-sm text-slate-400">{vazio}</p>
      )}
    </section>
  );
}

function Item({
  r,
  atrasada,
  onConcluir,
  onRemover,
}: {
  r: Revisao;
  atrasada?: boolean;
  onConcluir: () => void;
  onRemover: () => void;
}) {
  const rotulo = ["D+1", "D+7", "D+30"][r.ciclo] ?? "—";
  return (
    <li className="py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm">
      <div>
        <p>{r.assunto}</p>
        <p className="text-xs text-slate-500">
          {r.disciplina} · {rotulo} ·{" "}
          <span className={atrasada ? "text-amber-400" : ""}>{formatarBR(r.proxima)}</span>
        </p>
      </div>
      <div className="flex gap-2">
        <button className="btn" onClick={onConcluir}>
          Revisei
        </button>
        <button className="btn text-slate-400" onClick={onRemover}>
          Excluir
        </button>
      </div>
    </li>
  );
}
