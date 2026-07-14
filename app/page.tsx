"use client";

import Link from "next/link";
import { CONCURSO, TRILHA } from "@/lib/data";
import { Revisao, Sessao, diasAte, formatarBR, hoje, usePersisted } from "@/lib/store";

type EditalState = {
  dataPrevista: string;
  publicado: boolean;
  dataProva: string;
  cargo: string;
};

const totalTopicos = TRILHA.reduce((n, d) => n + d.topicos.length, 0);

export default function Painel() {
  const [progresso] = usePersisted<Record<string, boolean>>("progresso", {});
  const [sessoes] = usePersisted<Sessao[]>("sessoes", []);
  const [revisoes] = usePersisted<Revisao[]>("revisoes", []);
  const [edital, , editalLoaded] = usePersisted<EditalState>("edital", {
    dataPrevista: CONCURSO.previsaoEdital,
    publicado: false,
    dataProva: "",
    cargo: "",
  });

  const concluidos = Object.values(progresso).filter(Boolean).length;
  const pct = Math.round((concluidos / totalTopicos) * 100);

  const inicioSemana = new Date();
  inicioSemana.setDate(inicioSemana.getDate() - 6);
  const limite = inicioSemana.toISOString().slice(0, 10);
  const minutosSemana = sessoes
    .filter((s) => s.data >= limite)
    .reduce((n, s) => n + s.minutos, 0);

  const acertos = sessoes.reduce((n, s) => n + (s.acertos ?? 0), 0);
  const questoes = sessoes.reduce((n, s) => n + (s.total ?? 0), 0);

  const vencidas = revisoes.filter((r) => !r.concluida && r.proxima <= hoje());

  const alvo = edital.publicado && edital.dataProva ? edital.dataProva : edital.dataPrevista;
  const rotuloAlvo = edital.publicado && edital.dataProva ? "Dia da prova" : "Previsão do edital";
  const dias = editalLoaded ? diasAte(alvo) : null;

  return (
    <div className="space-y-8">
      <section>
        <p className="kicker">{CONCURSO.orgao}</p>
        <h1 className="text-3xl font-bold tracking-tight mt-1.5">
          {CONCURSO.vagas.toLocaleString("pt-BR")} vagas · banca {CONCURSO.banca}
        </h1>
        <p className="text-sm text-slate-400 mt-2">{CONCURSO.detalheVagas}</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="stamp p-4">
          <p className="kicker text-[var(--color-accent)]">{rotuloAlvo}</p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-accent)]">
            {dias === null ? "—" : dias >= 0 ? (
              <>
                {dias} <span className="text-base font-semibold">dias</span>
              </>
            ) : (
              "chegou"
            )}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">{formatarBR(alvo)}</p>
        </div>
        <Metric
          rotulo="Trilha pré-edital"
          valor={`${pct}%`}
          detalhe={`${concluidos} de ${totalTopicos} tópicos`}
        />
        <Metric
          rotulo="Estudo (7 dias)"
          valor={`${Math.floor(minutosSemana / 60)}h${String(minutosSemana % 60).padStart(2, "0")}`}
          detalhe={`${sessoes.length} sessões registradas`}
        />
        <Metric
          rotulo="Aproveitamento"
          valor={questoes ? `${Math.round((acertos / questoes) * 100)}%` : "—"}
          detalhe={questoes ? `${acertos}/${questoes} questões` : "sem questões ainda"}
        />
      </section>

      <section className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Revisões de hoje</h2>
          <Link href="/revisoes" className="text-sm text-[var(--color-accent)] hover:underline">
            abrir revisões →
          </Link>
        </div>
        {vencidas.length === 0 ? (
          <p className="text-sm text-slate-400">
            Nada vencido. Cada assunto estudado no Ciclo entra automaticamente na fila de
            revisão em D+1, D+7 e D+30.
          </p>
        ) : (
          <ul className="space-y-1 text-sm">
            {vencidas.slice(0, 6).map((r) => (
              <li key={r.id} className="flex justify-between gap-4">
                <span>{r.assunto}</span>
                <span className="text-amber-400 shrink-0">{formatarBR(r.proxima)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card p-5">
        <h2 className="font-semibold mb-3">Onde atacar agora (pré-edital)</h2>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>
            <b className="text-white">Prioridade 1:</b> Conhecimentos Pedagógicos (LDB,
            didática, avaliação, planejamento, políticas públicas), Legislação e Português.
            É o conteúdo que raramente muda de edital para edital.
          </li>
          <li>
            <b className="text-white">Padrão FGV:</b> enunciado longo, reescrita de frases e
            aplicação de lei a caso concreto. Treinar questões da própria banca vale mais que
            volume de teoria.
          </li>
          <li>
            <b className="text-white">Quando o edital sair:</b> vá em{" "}
            <Link href="/edital" className="text-[var(--color-accent)] hover:underline">
              Edital
            </Link>{" "}
            e cole o conteúdo programático — ele vira checklist sem apagar seu progresso.
          </li>
        </ul>
      </section>
    </div>
  );
}

function Metric({
  rotulo,
  valor,
  detalhe,
}: {
  rotulo: string;
  valor: string;
  detalhe: string;
}) {
  return (
    <div className="card p-4">
      <p className="kicker">{rotulo}</p>
      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">{valor}</p>
      <p className="mt-1 text-xs text-slate-500">{detalhe}</p>
    </div>
  );
}
