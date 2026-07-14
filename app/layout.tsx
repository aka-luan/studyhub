import type { Metadata } from "next";
import Link from "next/link";
import { Archivo, Bitter, IBM_Plex_Mono } from "next/font/google";
import MiniTimer from "./mini-timer";
import NavLinks from "./nav-links";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const bitter = Bitter({ subsets: ["latin"], variable: "--font-bitter" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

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
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${bitter.variable} ${plexMono.variable}`}
    >
      <body>
        <header className="sticky top-0 z-10 border-b border-[var(--color-line)] bg-[color-mix(in_srgb,var(--color-ink)_86%,transparent)] backdrop-blur">
          <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-[family-name:var(--font-display)] font-bold tracking-tight"
            >
              <span
                aria-hidden
                className="grid size-6 place-items-center rounded border border-[var(--color-accent)] font-mono text-[10px] font-semibold text-[var(--color-accent)]"
              >
                PA
              </span>
              Hub SEDUC-PA
            </Link>
            <NavLinks items={NAV} />
            <MiniTimer />
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl border-t border-[var(--color-line)] px-4 pb-10 pt-4 text-xs text-slate-500">
          Dados salvos no seu navegador (localStorage). Conteúdo pré-edital baseado em
          certames anteriores da SEDUC-PA e no padrão FGV — substitua pelo edital oficial
          quando for publicado.
        </footer>
      </body>
    </html>
  );
}
