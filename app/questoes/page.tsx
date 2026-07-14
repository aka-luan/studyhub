"use client";

import { useMemo, useState } from "react";
import { QUESTOES, Questao, TRILHA } from "@/lib/data";
import { Sessao, hoje, uid, usePersisted } from "@/lib/store";

export default function Questoes() {
  const [minhas, setMinhas] = usePersisted<Questao[]>("questoes-minhas", []);
  const [, setSessoes] = usePersisted<Sessao[]>("sessoes", []);
  const [filtro, setFiltro] = useState("Todas");
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const [revelado, setRevelado] = useState<Record<string, boolean>>({});
  const [criando, setCriando] = useState(false);

  const banco = useMemo(() => [...QUESTOES, ...minhas], [minhas]);
  const disciplinas = ["Todas", ...new Set(banco.map((q) => q.disciplina))];
  const lista = filtro === "Todas" ? banco : banco.filter((q) => q.disciplina === filtro);

  const respondidas = lista.filter((q) => revelado[q.id]);
  const acertos = respondidas.filter((q) => respostas[q.id] === q.correta).length;

  const salvarNoHistorico = () => {
    if (respondidas.length === 0) return;
    setSessoes((s) => [
      {
        id: uid(),
        disciplina: filtro === "Todas" ? "Questões (misto)" : filtro,
        minutos: 0,
        data: hoje(),
        acertos,
        total: respondidas.length,
      },
      ...s,
    ]);
    setRespostas({});
    setRevelado({});
  };

  const criar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (n: string) => (f.elements.namedItem(n) as HTMLInputElement).value.trim();
    const alternativas = [get("a1"), get("a2"), get("a3"), get("a4")].filter(Boolean);
    if (!get("enunciado") || alternativas.length < 2) return;
    setMinhas((m) => [
      ...m,
      {
        id: uid(),
        disciplina: get("disciplina"),
        enunciado: get("enunciado"),
        alternativas,
        correta: Number(get("correta")) - 1,
        comentario: get("comentario"),
      },
    ]);
    f.reset();
    setCriando(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Banco de questões</h1>
          <p className="text-sm text-slate-400 mt-1">
            {banco.length} questões · estilo FGV. Adicione as suas — ficam salvas no navegador.
          </p>
        </div>
        <button className="btn" onClick={() => setCriando((c) => !c)}>
          {criando ? "Cancelar" : "Nova questão"}
        </button>
      </header>

      {criando && (
        <form onSubmit={criar} className="card p-5 grid gap-3">
          <select name="disciplina" className="input">
            {TRILHA.map((d) => (
              <option key={d.id} value={d.nome}>
                {d.nome}
              </option>
            ))}
          </select>
          <input name="enunciado" className="input" placeholder="Enunciado" />
          <div className="grid gap-2 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <input
                key={i}
                name={`a${i}`}
                className="input"
                placeholder={`Alternativa ${String.fromCharCode(64 + i)}`}
              />
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-[auto_1fr]">
            <select name="correta" className="input sm:w-40">
              {[1, 2, 3, 4].map((i) => (
                <option key={i} value={i}>
                  Gabarito: {String.fromCharCode(64 + i)}
                </option>
              ))}
            </select>
            <input name="comentario" className="input" placeholder="Comentário do gabarito" />
          </div>
          <button className="btn btn-accent">Adicionar ao banco</button>
        </form>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <select className="input sm:w-72" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          {disciplinas.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {respondidas.length > 0 && (
          <>
            <span className="text-sm text-slate-400">
              {acertos}/{respondidas.length} nesta rodada
            </span>
            <button className="btn btn-accent" onClick={salvarNoHistorico}>
              Salvar resultado
            </button>
          </>
        )}
      </div>

      {lista.map((q, idx) => {
        const marcada = respostas[q.id];
        const mostrar = revelado[q.id];
        return (
          <article key={q.id} className="card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              {idx + 1}. {q.disciplina}
            </p>
            <p className="mt-2">{q.enunciado}</p>
            <ul className="mt-3 space-y-1.5">
              {q.alternativas.map((alt, i) => {
                const certa = mostrar && i === q.correta;
                const errada = mostrar && marcada === i && i !== q.correta;
                return (
                  <li key={i}>
                    <label
                      className={`flex items-start gap-2.5 text-sm rounded px-2 py-1.5 cursor-pointer ${
                        certa ? "bg-[var(--color-accent-soft)]" : errada ? "bg-[#4c1d1d]" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={marcada === i}
                        onChange={() => setRespostas((r) => ({ ...r, [q.id]: i }))}
                        className="mt-0.5 accent-[var(--color-accent)]"
                      />
                      <span>
                        <b className="text-slate-400 mr-1">{String.fromCharCode(65 + i)})</b>
                        {alt}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex items-center gap-3">
              <button
                className="btn"
                disabled={marcada === undefined}
                onClick={() => setRevelado((r) => ({ ...r, [q.id]: true }))}
              >
                Responder
              </button>
              {mostrar && (
                <span
                  className={`text-sm ${
                    marcada === q.correta ? "text-[var(--color-accent)]" : "text-red-400"
                  }`}
                >
                  {marcada === q.correta ? "Acertou" : "Errou"}
                </span>
              )}
            </div>
            {mostrar && q.comentario && (
              <p className="mt-3 text-sm text-slate-300 border-l-2 border-[var(--color-line)] pl-3">
                {q.comentario}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
