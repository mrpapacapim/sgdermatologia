import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { setResponseStatus } from "@tanstack/react-start/server";
import { createIsomorphicFn } from "@tanstack/react-start";

import { BlogShell } from "@/components/blog/blog-shell";
import { getBlogPost } from "@/lib/blog.functions";
import { formatDate, postUrl, SITE_URL } from "@/lib/dex";
import { breadcrumbSchema, clinicSchema, graph, jsonLd, napFrom, pageHead, settingsFromMatches } from "@/lib/seo";

const mark404 = createIsomorphicFn().server(() => setResponseStatus(404)).client(() => {});

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getBlogPost({ data: { slug: params.slug } });
    if (!post) {
      mark404();
      throw notFound();
    }
    return post;
  },
  head: ({ loaderData: p, params, matches }) => {
    // Vale para slug inexistente (404) e para falha do Dex (500): o status já orienta os buscadores, sem noindex.
    if (!p) return { meta: [{ title: "Artigo indisponível | SG Dermatologia" }] };
    const title = p.seo?.title || p.title;
    const description = p.seo?.description || p.description || p.excerpt || "";
    const url = postUrl(params.slug);
    const head = pageHead({
      title,
      description,
      path: url,
      type: "article",
      image: p.featured_image?.url,
      imageAlt: p.featured_image?.alt_text ?? undefined,
    });
    const fallbackLd = {
      "@type": "BlogPosting",
      headline: p.title,
      description,
      url,
      mainEntityOfPage: url,
      inLanguage: "pt-BR",
      datePublished: p.published_at,
      ...(p.modified_at ? { dateModified: p.modified_at } : {}),
      ...(p.featured_image ? { image: p.featured_image.url } : {}),
      ...(p.author ? { author: { "@type": "Person", name: p.author.name } } : {}),
      publisher: { "@id": `${SITE_URL}/#clinica` },
    };
    return {
      meta: [
        ...head.meta,
        { property: "article:published_time", content: p.published_at },
        ...(p.modified_at ? [{ property: "article:modified_time", content: p.modified_at }] : []),
      ],
      links: head.links,
      scripts: [
        // O JSON-LD do Dex tem prioridade; sem ele, usa o BlogPosting montado aqui.
        ...(p.json_ld ? [{ type: "application/ld+json", children: p.json_ld.replace(/</g, "\\u003c") }] : []),
        jsonLd(
          graph(
            ...(p.json_ld ? [] : [fallbackLd]),
            clinicSchema([], napFrom(settingsFromMatches(matches))),
            breadcrumbSchema([
              { name: "Início", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: p.title, path: url },
            ]),
          ),
        ),
      ],
    };
  },
  component: PostPage,
  notFoundComponent: () => (
    <BlogShell>
      <main className="container-page py-20">
        <h1 className="font-display text-3xl">Artigo não encontrado</h1>
        <p className="mt-3 text-muted-foreground">Este artigo não existe ou foi removido.</p>
        <Link to="/blog" className="mt-6 inline-block underline underline-offset-4">Ver todos os artigos</Link>
      </main>
    </BlogShell>
  ),
  errorComponent: () => (
    <BlogShell><main className="container-page py-20"><p>Não foi possível carregar este artigo agora. Tente novamente em instantes.</p></main></BlogShell>
  ),
});

function PostPage() {
  const p = Route.useLoaderData();
  return (
    <BlogShell>
      <main className="container-page py-14">
        <article className="mx-auto max-w-[70ch]">
          <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">← Blog</Link>
          <h1 className="mt-6 font-display text-4xl leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            <time dateTime={p.published_at}>{formatDate(p.published_at)}</time>
            {p.author && <> · {p.author.name}</>}
            {p.category && (
              <> · <Link to="/blog" search={{ categoria: p.category.slug }} className="underline underline-offset-4">{p.category.name}</Link></>
            )}
          </p>
          {p.featured_image && (
            <img src={p.featured_image.url} alt={p.featured_image.alt_text ?? ""} width={p.featured_image.width ?? 1536} height={p.featured_image.height ?? 1024} loading="eager" className="mt-8 h-auto w-full rounded-lg" />
          )}
          <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: p.content?.html ?? "" }} />
        </article>
      </main>
    </BlogShell>
  );
}
