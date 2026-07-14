import type { Metadata } from "next";
import Link from "next/link";
import MiniTimer from "./mini-timer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hub de Estudos — Concurso SEDUC-PA",
  description:
    "Ambiente de estudos pré-edital para o concurso SEDUC-PA 2026 (FGV, 2.000 vagas): trilha, ciclo de estudos, revisão espaçada e banco de questões.",
};

const NAV = [
  { href: "/", label: "Painel" },
  { href: "/trilha", label: "Trilha" },
  { href: "/ciclo", label: "Ciclo" },
  { href: "/revisoes", label: "Revisões" },
  { href: "/questoes", label: "Questões" },
  { href: "/edital", label: "Edital" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="border-b border-[var(--color-line)] bg-[#0c1526]/80 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="font-semibold tracking-tight">
              <span className="text-[var(--color-accent)]">●</span> Hub SEDUC-PA
            </Link>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
              {NAV.slice(1).map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
            <MiniTimer />
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-10 pt-4 text-xs text-slate-500">
          Dados salvos no seu navegador (localStorage). Conteúdo pré-edital baseado em
          certames anteriores da SEDUC-PA e no padrão FGV — substitua pelo edital oficial
          quando for publicado.
        </footer>
      </body>
    </html>
  );
}
