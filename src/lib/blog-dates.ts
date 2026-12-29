/**
 * Datas de publicação exibidas no blog (pedido do cliente: datas retroativas).
 *
 * O Dex publica 1 artigo por dia, com a data real. Aqui cada artigo recebe uma data no
 * passado, em ordem de publicação: o 1º em BACKDATE_START, o 2º 7 dias depois e assim
 * por diante. Quando essa data alcança a data real, vale a data real (nunca uma data futura).
 *
 * - A data de cada artigo depende só da posição dele na ordem real de publicação, então não
 *   muda quando novos artigos chegam.
 * - Vale para a página, a listagem, o schema (JSON-LD), as meta tags e o sitemap.
 * - Para desligar, troque BACKDATE_ENABLED para false: tudo volta às datas reais do Dex.
 */
import type { DexPost } from "./dex";

export const BACKDATE_ENABLED = true;
export const BACKDATE_START = "2026-10-05T12:00:00.000Z";
export const BACKDATE_STEP_DAYS = 7;

const DAY_MS = 24 * 60 * 60 * 1000;

const realTime = (p: DexPost) => new Date(p.published_at).getTime();

/** slug → data exibida (ISO), calculada a partir de todos os posts publicados. */
export function backdateMap(all: DexPost[]): Map<string, string> {
  const start = new Date(BACKDATE_START).getTime();
  const ordered = [...all].sort((a, b) => realTime(a) - realTime(b) || a.id.localeCompare(b.id));
  const map = new Map<string, string>();
  ordered.forEach((p, i) => {
    const real = realTime(p);
    const shown = Number.isNaN(real) ? start + i * BACKDATE_STEP_DAYS * DAY_MS : Math.min(real, start + i * BACKDATE_STEP_DAYS * DAY_MS);
    map.set(p.slug, new Date(shown).toISOString());
  });
  return map;
}

function rewriteJsonLd(jsonLd: string, iso: string): string | null {
  try {
    const visit = (node: unknown): unknown => {
      if (Array.isArray(node)) return node.map(visit);
      if (node && typeof node === "object") {
        const out: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(node)) {
          out[k] = k === "datePublished" || k === "dateModified" || k === "dateCreated" ? iso : visit(v);
        }
        return out;
      }
      return node;
    };
    return JSON.stringify(visit(JSON.parse(jsonLd)));
  } catch {
    // JSON-LD inválido: a página usa o schema de reserva, que já sai com a data exibida.
    return null;
  }
}

/** Aplica a data exibida a um post (data, modificação, epoch e JSON-LD). */
export function withDisplayDate(post: DexPost, map: Map<string, string>): DexPost {
  if (!BACKDATE_ENABLED) return post;
  const iso = map.get(post.slug);
  if (!iso) return post;
  const epoch = Math.floor(new Date(iso).getTime() / 1000);
  return {
    ...post,
    published_at: iso,
    modified_at: iso,
    updated_at: epoch,
    ...("publication_date" in post ? { publication_date: epoch } : {}),
    json_ld: post.json_ld ? rewriteJsonLd(post.json_ld, iso) : post.json_ld,
  };
}

export function withDisplayDates(posts: DexPost[], all: DexPost[]): DexPost[] {
  if (!BACKDATE_ENABLED) return posts;
  const map = backdateMap(all);
  return posts.map((p) => withDisplayDate(p, map));
}
