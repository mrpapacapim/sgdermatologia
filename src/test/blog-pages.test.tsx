import React from "react";
import { renderToString } from "react-dom/server";
import { createMemoryHistory, createRootRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { afterEach, expect, it, vi } from "vitest";
import { clearDexCache, fetchPost, fetchPosts, fetchCategories } from "../lib/dex.server";
import { Route as index } from "../routes/blog.index";
import { Route as detail } from "../routes/blog.$slug";

vi.mock("@/lib/blog.functions", () => ({
  getBlogList: async ({ data }: { data: { page: number; category?: string } }) => ({ list: await fetchPosts(data.page, data.category), categories: await fetchCategories() }),
  getBlogPost: async ({ data }: { data: { slug: string } }) => fetchPost(data.slug),
}));
vi.mock("@tanstack/react-start", () => ({ createIsomorphicFn: () => ({ server: () => ({ client: () => () => {} }) }) }));
vi.mock("@tanstack/react-start/server", () => ({ setResponseStatus: vi.fn() }));

process.env["DEX_API_KEY"] = "test";
afterEach(() => { vi.restoreAllMocks(); clearDexCache(); });

const post = {
  id: "1", slug: "acne", title: "Acne", excerpt: "Investigação clínica", featured_image: null,
  category: null, author: { name: "SG" }, published_at: "2026-10-14T12:00:00.000Z",
  seo: { title: "Acne médica | SG", description: "Cuidados e diagnóstico" },
  json_ld: '{"@context":"https://schema.org","@type":"BlogPosting"}',
  content: { html: "<h2>Diagnóstico</h2><p>Cuidados da pele</p>" },
};

async function open(path: string) {
  const root = createRootRoute({ component: Outlet });
  Object.assign(index.options, { id: "/blog/", path: "/blog/", getParentRoute: () => root });
  Object.assign(detail.options, { id: "/blog/$slug", path: "/blog/$slug", getParentRoute: () => root });
  const tree = root.addChildren([index, detail]);
  const router = createRouter({ routeTree: tree, history: createMemoryHistory({ initialEntries: [path] }), isServer: true });
  await router.load();
  await Promise.all(router.state.matches.map((m) => {
    const route = Object.values(router.routesById).find((r) => r.id === m.routeId);
    return route ? router.loadRouteChunk(route) : undefined;
  }));
  return { router, html: renderToString(<RouterProvider router={router} />) };
}

it("renders list content from the API", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => new Response(JSON.stringify(String(url).includes("categories") ? { categories: [] } : { posts: [post], page: 1, per_page: 12, total: 1, total_pages: 1 })));
  const { html, router } = await open("/blog");
  expect(html).toContain("Investigação clínica");
  expect(html).toContain('href="/blog/acne"');
  // /blog/ redireciona para /blog: o canonical precisa apontar para o endereço final.
  const match = router.state.matches.find((m) => m.routeId === "/blog/");
  expect(match?.links).toContainEqual({ rel: "canonical", href: "https://www.sgdermatologia.com.br/blog" });
});

it("renders a post with its API SEO tags and JSON-LD", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ post })));
  const { html, router } = await open("/blog/acne");
  expect(html).toContain("Cuidados da pele");
  const match = router.state.matches.at(-1);
  expect(match?.meta).toContainEqual({ property: "og:type", content: "article" });
  expect(match?.meta).toContainEqual({ property: "og:title", content: "Acne médica | SG" });
  expect(match?.meta).toContainEqual({ property: "og:url", content: "https://www.sgdermatologia.com.br/blog/acne" });
  expect(match?.meta).toContainEqual({ name: "twitter:card", content: "summary_large_image" });
  expect(match?.meta).toContainEqual({ title: "Acne médica | SG" });
  expect(match?.meta).toContainEqual({ name: "description", content: "Cuidados e diagnóstico" });
  expect(match?.links).toContainEqual({ rel: "canonical", href: "https://www.sgdermatologia.com.br/blog/acne" });
  expect(match?.headScripts?.[0]?.children).toContain('"@type":"BlogPosting"');
});

it("marks unknown slugs not found", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response('{"code":"not_found"}', { status: 404 }));
  const { router } = await open("/blog/unknown");
  expect(router.state.matches.at(-1)?.status).toBe("notFound");
});

const emptyApi = async (url: unknown) =>
  new Response(JSON.stringify(String(url).includes("categories") ? { categories: [] } : { posts: [], page: 1, per_page: 12, total: 0, total_pages: 0 }));

it("shows the empty state without noindex while there are no posts", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(emptyApi);
  const { html, router } = await open("/blog");
  expect(html).toContain("Ainda não há artigos publicados");
  const match = router.state.matches.find((m) => m.routeId === "/blog/");
  expect(JSON.stringify(match?.meta)).not.toContain("noindex");
});

it.each(["/blog?categoria=inexistente", "/blog?pagina=99"])("marks %s not found", async (path) => {
  vi.spyOn(globalThis, "fetch").mockImplementation(emptyApi);
  const { router } = await open(path);
  expect(router.state.matches.at(-1)?.status).toBe("notFound");
});
