import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FALLBACK_SETTINGS, type SiteSettings } from "@/lib/settings-defaults";
import {
  PROCEDURES,
  PROFESSIONALS,
  type Procedure,
  type Professional,
} from "@/content/site";

export { FALLBACK_SETTINGS, toWhatsAppNumber } from "@/lib/settings-defaults";
export type {
  ContactSettings,
  HoursSettings,
  InstitutionalSettings,
  SiteSettings,
} from "@/lib/settings-defaults";

/** Evita que uma lentidão do banco segure a renderização das páginas. */
const SETTINGS_TIMEOUT_MS = 2500;

export async function fetchSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("key, value")
    .abortSignal(AbortSignal.timeout(SETTINGS_TIMEOUT_MS));
  if (error || !data) return FALLBACK_SETTINGS;
  const map = Object.fromEntries(data.map((row) => [row.key, row.value])) as Partial<
    Record<keyof SiteSettings, unknown>
  >;
  return {
    contact: { ...FALLBACK_SETTINGS.contact, ...(map.contact as object) },
    hours: { ...FALLBACK_SETTINGS.hours, ...(map.hours as object) },
    institutional: {
      ...FALLBACK_SETTINGS.institutional,
      ...(map.institutional as object),
    },
    procedures: (map.procedures as Procedure[] | undefined) ?? null,
    professionals: (map.professionals as Professional[] | undefined) ?? null,
  };
}

export function useSiteSettings() {
  const query = useQuery({
    queryKey: ["site-settings"],
    queryFn: fetchSettings,
    staleTime: 5 * 60 * 1000,
  });
  return query.data ?? FALLBACK_SETTINGS;
}

/** Procedimentos administráveis: usa o conteúdo salvo no painel, se existir. */
export function useProcedures(): Procedure[] {
  const settings = useSiteSettings();
  return settings.procedures?.length ? settings.procedures : PROCEDURES;
}

/** Profissionais administráveis: usa o conteúdo salvo no painel, se existir. */
export function useProfessionals(): Professional[] {
  const settings = useSiteSettings();
  return settings.professionals?.length ? settings.professionals : PROFESSIONALS;
}

export function maskBrPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
