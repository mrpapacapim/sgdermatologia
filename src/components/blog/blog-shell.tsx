import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { CLINIC, MEDICAL_DISCLAIMER } from "@/content/site";
import { useNap } from "@/lib/use-nap";

/** Layout das páginas internas (blog, tratamentos, médicos). */
export function SiteShell({ children }: { children: ReactNode }) {
  const nap = useNap();
  return (
    <div className="blog-theme min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/95">
        <div className="container-page flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <Link to="/" className="flex flex-col leading-none" aria-label="SG Dermatologia — início">
            <span className="font-display text-2xl font-semibold tracking-tight">SG</span>
            <span className="mt-0.5 text-[0.625rem] tracking-[0.28em] text-muted-foreground">
              DERMATOLOGIA
            </span>
          </Link>
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted-foreground"
            aria-label="Principal"
          >
            <a href="/tratamentos" className="hover:text-foreground">
              Tratamentos
            </a>
            <a href="/dermatologistas" className="hover:text-foreground">
              Dermatologistas
            </a>
            <a href="/blog" className="hover:text-foreground">
              Blog
            </a>
            <a
              href="/#agendar"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Agendar consulta
            </a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-border py-10">
        <div className="container-page grid gap-6 text-sm text-muted-foreground md:grid-cols-3">
          <div>
            <p className="font-medium text-foreground">{CLINIC.name}</p>
            <address className="mt-2 not-italic leading-relaxed">
              {CLINIC.address.full}
              <br />
              {nap.phoneE164 && (
                <a href={`tel:${nap.phoneE164}`} className="hover:text-foreground">
                  {nap.phoneDisplay}
                </a>
              )}
            </address>
          </div>
          <div>
            <p className="font-medium text-foreground">Horário</p>
            <p className="mt-2 leading-relaxed">{nap.hours.join(" · ")}</p>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Rodapé">
            <a href="/" className="hover:text-foreground">
              Início
            </a>
            <a href="/tratamentos" className="hover:text-foreground">
              Tratamentos
            </a>
            <a href="/dermatologistas" className="hover:text-foreground">
              Dermatologistas
            </a>
            <a href="/blog" className="hover:text-foreground">
              Blog
            </a>
            <a
              href={nap.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Instagram
            </a>
            <a href="/privacidade" className="hover:text-foreground">
              Política de Privacidade
            </a>
          </nav>
        </div>
        <p className="container-page mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {CLINIC.name} · {MEDICAL_DISCLAIMER}
        </p>
      </footer>
    </div>
  );
}

/** Mantido para as rotas do blog. */
export const BlogShell = SiteShell;
