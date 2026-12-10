import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { z } from "zod";

import { BlogShell } from "@/components/blog/blog-shell";
import { getBlogList } from "@/lib/blog.functions";
import { formatDate, SITE_URL } from "@/lib/dex";
import { breadcrumbSchema, clinicSchema, graph, jsonLd, napFrom, pageHead, settingsFromMatches } from "@/lib/seo";

const searchSchema = z.object({
  pagina: z.coerce.number().int().min(1).optional().catch(undefined),
  categoria: z.string().optional().catch(undefined),
});

const TITLE = "Blog | SG Dermatologia";
const DESC = "Artigos sobre saúde da pele, cabelos e unhas escritos para pacientes da SG Dermatologia em Manaus.";

export const Route = createFileRoute("/blog/")({
  validateSearch: (s) => searchSchema.parse(s),
  loaderDeps: ({ search }) => ({ page: search.pagina ?? 1, category: search.categoria }),
  loader: async ({ deps }) => {
    const data = await getBlogList({ data: { page: deps.page, ...(deps.category ? { category: deps.category } : {}) } });
    // Categoria inexistente ou página além da última: 404 de verdade, em vez de lista vazia indexável.
    const unknownCategory = !!deps.category && !data.categories.some((c) => c.slug === deps.category);
    if (data.list.posts.length === 0 && (deps.page > 1 || unknownCategory)) throw notFound();
    return data;
  },
  head: ({ loaderData, match, matches }) => {
    // Páginas 2+ e categorias têm canonical próprio (cada uma lista artigos diferentes).
    const qs = new URLSearchParams();
    if (match.search.categoria) qs.set("categoria", match.search.categoria);
    if (loaderData && loaderData.list.page > 1) qs.set("pagina", String(loaderData.list.page));
    const path = qs.size ? `/blog?${qs}` : "/blog";
    return {
      ...pageHead({ title: TITLE, description: DESC, path }),
      scripts: [
        jsonLd(
          graph(
            {
              "@type": "Blog",
              "@id": `${SITE_URL}/blog#blog`,
              url: `${SITE_URL}/blog`,
              name: TITLE,
              inLanguage: "pt-BR",
              publisher: { "@id": `${SITE_URL}/#clinica` },
            },
            clinicSchema([], napFrom(settingsFromMatches(matches))),
            breadcrumbSchema([
              { name: "Início", path: "/" },
              { name: "Blog", path: "/blog" },
            ]),
          ),
        ),
      ],
    };
  },
  component: BlogList,
  errorComponent: () => (
    <BlogShell>
      <main className="container-page py-20"><p>Não foi possível carregar os artigos agora. Tente novamente em instantes.</p></main>
    </BlogShell>
  ),
  notFoundComponent: () => (
    <BlogShell>
      <main className="container-page py-20">
        <h1 className="font-display text-3xl">Página não encontrada</h1>
        <p className="mt-3 text-muted-foreground">Não há artigos neste endereço.</p>
        <Link to="/blog" className="mt-6 inline-block underline underline-offset-4">Ver todos os artigos</Link>
      </main>
    </BlogShell>
  ),
});

function BlogList() {
  const { list, categories } = Route.useLoaderData();
  const { categoria } = Route.useSearch();
  return (
    <BlogShell>
      <main className="container-page py-14">
        <h1 className="font-display text-4xl md:text-5xl">Blog</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{DESC}</p>

        {categories.length > 0 && (
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categorias">
            <Link to="/blog" className={chip(!categoria)}>Todos</Link>
            {categories.map((c) => (
              <Link key={c.id} to="/blog" search={{ categoria: c.slug }} className={chip(categoria === c.slug)}>
                {c.name}
              </Link>
            ))}
          </nav>
        )}

        {list.posts.length === 0 ? (
          <p className="mt-16 text-muted-foreground">Ainda não há artigos publicados. Volte em breve.</p>
        ) : (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {list.posts.map((p) => (
              <li key={p.id} className="overflow-hidden rounded-lg border border-border bg-card">
                <a href={`/blog/${p.slug}`} className="block">
                  {p.featured_image && (
                    <img src={p.featured_image.url} alt={p.featured_image.alt_text ?? ""} width={p.featured_image.width ?? undefined} height={p.featured_image.height ?? undefined} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                  )}
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {p.category?.name}{p.category ? " · " : ""}<time dateTime={p.published_at}>{formatDate(p.published_at)}</time>
                    </p>
                    <h2 className="mt-2 text-xl font-semibold leading-snug">{p.title}</h2>
                    {p.excerpt && <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>}
                    <span className="mt-4 inline-block text-sm font-medium underline underline-offset-4">Ler artigo</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}

        {list.total_pages > 1 && (
          <nav className="mt-12 flex items-center gap-4 text-sm" aria-label="Paginação">
            {list.page > 1 && <Link to="/blog" search={{ ...(categoria ? { categoria } : {}), pagina: list.page - 1 }}>← Anteriores</Link>}
            <span className="text-muted-foreground">Página {list.page} de {list.total_pages}</span>
            {list.page < list.total_pages && <Link to="/blog" search={{ ...(categoria ? { categoria } : {}), pagina: list.page + 1 }}>Próximos →</Link>}
          </nav>
        )}
      </main>
    </BlogShell>
  );
}

function chip(active: boolean) {
  return `rounded-full border px-4 py-2 text-sm ${active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`;
}
