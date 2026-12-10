import { createFileRoute } from "@tanstack/react-router";

import { postUrl, SITE_URL } from "@/lib/dex";
import { fetchAllPosts } from "@/lib/dex.server";
import { DOCTORS } from "@/content/medicos";
import { TREATMENTS } from "@/content/tratamentos";

/** Data da última revisão do conteúdo fixo (páginas, tratamentos, médicos). Atualizar ao editar. */
const CONTENT_UPDATED = "2026-12-08";

const STATIC = [
  "/",
  "/tratamentos",
  ...TREATMENTS.map((t) => `/tratamentos/${t.slug}`),
  "/dermatologistas",
  ...DOCTORS.map((d) => `/dermatologistas/${d.slug}`),
  "/privacidade",
  "/cookies",
  "/termos",
];

function blogLastmod(posts: { updated_at?: number | null }[]) {
  const latest = Math.max(0, ...posts.map((p) => p.updated_at ?? 0));
  return latest ? `<lastmod>${new Date(latest * 1000).toISOString()}</lastmod>` : "";
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let posts: Awaited<ReturnType<typeof fetchAllPosts>> = [];
        try {
          posts = await fetchAllPosts();
        } catch (e) {
          console.error(e);
          return new Response("Sitemap temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
        }
        const urls = [
          ...STATIC.map((p) => `<url><loc>${SITE_URL}${p}</loc><lastmod>${CONTENT_UPDATED}</lastmod></url>`),
          // O blog só entra no sitemap quando há artigos publicados (página vazia fica com noindex).
          ...(posts.length ? [`<url><loc>${SITE_URL}/blog</loc>${blogLastmod(posts)}</url>`] : []),
          ...posts.map((p) => {
            const lastmod = p.updated_at ? `<lastmod>${new Date(p.updated_at * 1000).toISOString()}</lastmod>` : "";
            return `<url><loc>${postUrl(encodeURIComponent(p.slug))}</loc>${lastmod}</url>`;
          }),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=300" } });
      },
    },
  },
});
