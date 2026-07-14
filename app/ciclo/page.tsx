"use client";

import { useState } from "react";
import { TRILHA } from "@/lib/data";
import {
  Revisao,
  Sessao,
  addDias,
  formatarBR,
  hoje,
  uid,
  usePersisted,
} from "@/lib/store";
import { formatarRestante, useTimer } from "@/lib/timer";

export default function Ciclo() {
  const [sessoes, setSessoes] = usePersisted<Sessao[]>("sessoes", []);
  const [, setRevisoes] = usePersisted<Revisao[]>("revisoes", []);
  const timer = useTimer();

  const [disciplina, setDisciplina] = useState(TRILHA[0].nome);
  const [assunto, setAssunto] = useState("");
  const [acertos, setAcertos] = useState("");
  const [total, setTotal] = useState("");

  const minutos = timer.duracaoMin;

  const registrar = (e: React.FormEvent) => {
    e.preventDefault();
    const sessao: Sessao = {
      id: uid(),
      disciplina,
      minutos,
      data: hoje(),
      acertos: acertos ? Number(acertos) : undefined,
      total: total ? Number(total) : undefined,
    };
    setSessoes((s) => [sessao, ...s]);

    if (assunto.trim()) {
      setRevisoes((r) => [
        {
          id: uid(),
          assunto: assunto.trim(),
          disciplina,
          criadaEm: hoje(),
          ciclo: 0,
          proxima: addDias(hoje(), 1),
          concluida: false,
        },
        ...r,
      ]);
    }

    setAssunto("");
    setAcertos("");
    setTotal("");
  };

  const minutosHoje = sessoes
    .filter((s) => s.data === hoje())
    .reduce((n, s) => n + s.minutos, 0);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Ciclo de estudos</h1>
        <p className="text-sm text-slate-400 mt-1">
          Estude no timer, registre a sessão. Se preencher o assunto, ele entra sozinho na
          fila de revisão espaçada (D+1, D+7, D+30).
        </p>
      </header>

      <section className="card p-6 text-center">
        <p className="font-mono text-6xl font-semibold tabular-nums tracking-tight">
          {formatarRestante(timer.restante)}
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          <button
            className="btn btn-accent"
            onClick={() => timer.alternar({ disciplina, assunto })}
          >
            {timer.rodando ? "Pausar" : "Iniciar"}
          </button>
          <button className="btn" onClick={timer.zerar}>
            Zerar
          </button>
          {[25, 50, 90].map((m) => (
            <button
              key={m}
              className="btn"
              onClick={() => {
                timer.setDuracao(m);
                timer.zerar();
              }}
            >
              {m} min
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4">
          Hoje: {minutosHoje} minutos registrados · o timer continua se você navegar ou
          recarregar a página
        </p>
      </section>

      <section className="card p-5">
        <h2 className="font-semibold mb-4">Registrar sessão</h2>
        <form onSubmit={registrar} className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="text-slate-400">Disciplina</span>
            <select
              className="input mt-1"
              value={disciplina}
              onChange={(e) => setDisciplina(e.target.value)}
            >
              {TRILHA.map((d) => (
                <option key={d.id} value={d.nome}>
                  {d.nome}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="text-slate-400">Assunto (vira revisão)</span>
            <input
              className="input mt-1"
              value={assunto}
              onChange={(e) => setAssunto(e.target.value)}
              placeholder="Ex.: LDB art. 21 a 28"
            />
          </label>
          <label className="text-sm">
            <span className="text-slate-400">Minutos</span>
            <input
              type="number"
              min={1}
              className="input mt-1"
              value={minutos}
              onChange={(e) => timer.setDuracao(Number(e.target.value))}
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">
              <span className="text-slate-400">Acertos</span>
              <input
                type="number"
                min={0}
                className="input mt-1"
                value={acertos}
                onChange={(e) => setAcertos(e.target.value)}
              />
            </label>
            <label className="text-sm">
              <span className="text-slate-400">Questões</span>
              <input
                type="number"
                min={0}
                className="input mt-1"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
              />
            </label>
          </div>
          <button className="btn btn-accent sm:col-span-2">Salvar sessão</button>
        </form>
      </section>

      <section className="card p-5">
        <h2 className="font-semibold mb-3">Histórico</h2>
        {sessoes.length === 0 ? (
          <p className="text-sm text-slate-400">Nenhuma sessão registrada ainda.</p>
        ) : (
          <ul className="divide-y divide-[var(--color-line)] text-sm">
            {sessoes.slice(0, 20).map((s) => (
              <li key={s.id} className="py-2 flex flex-wrap justify-between gap-2">
                <span>
                  <span className="text-slate-400">{formatarBR(s.data)}</span> · {s.disciplina}
                </span>
                <span className="text-slate-400">
                  {s.minutos} min
                  {s.total ? ` · ${s.acertos ?? 0}/${s.total} questões` : ""}
                  <button
                    className="ml-3 text-slate-500 hover:text-red-400"
                    onClick={() => setSessoes((all) => all.filter((x) => x.id !== s.id))}
                  >
                    remover
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
