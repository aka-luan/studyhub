"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Navegação do header com estado ativo por rota. */
export default function NavLinks({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap gap-x-1 gap-y-1 text-sm">
      {items.map((item) => {
        const ativo =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={ativo ? "page" : undefined}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              ativo
                ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
