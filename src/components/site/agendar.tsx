import type { ReactNode } from "react";

import { LeadDialogProvider, useLeadDialog } from "@/components/lead-dialog";
import { SiteShell } from "@/components/blog/blog-shell";

/** Página interna com o formulário de agendamento disponível (mesmo funil da home). */
export function SitePage({ children }: { children: ReactNode }) {
  return (
    <LeadDialogProvider>
      <SiteShell>{children}</SiteShell>
    </LeadDialogProvider>
  );
}

export function AgendarButton({
  procedure,
  source,
  label = "Agendar avaliação pelo WhatsApp",
}: {
  procedure?: string;
  source: string;
  label?: string;
}) {
  const { open } = useLeadDialog();
  return (
    <button
      type="button"
      onClick={() => open(procedure ? { procedure, source } : { source })}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
    >
      {label} ↗
    </button>
  );
}
