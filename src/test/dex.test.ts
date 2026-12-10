import { afterEach, describe, expect, it, vi } from "vitest";
import { clearDexCache, fetchPost, fetchPosts, fetchAllPosts, sanitizeContent } from "../lib/dex.server";

const post = { id: "1", slug: "acne", title: "Acne", featured_image: null, category: null, author: null, published_at: "2026-10-14T12:00:00.000Z" };

afterEach(() => { vi.restoreAllMocks(); clearDexCache(); });
process.env["DEX_API_KEY"] = "test";

describe("Dex blog", () => {
  it("lists posts", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ posts: [post], page: 1, per_page: 12, total: 1, total_pages: 1 })));
    const r = await fetchPosts(1);
    expect(r.posts[0]?.title).toBe("Acne");
  });
  it("returns a sanitized post", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ post: { ...post, content: { html: "<h2>Oi</h2><script>x()</script>" } } })));
    const p = await fetchPost("acne");
    expect(p?.content?.html).toBe("<h2>Oi</h2>");
  });
  it("unknown slug is null (404)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ code: "not_found" }), { status: 404 }));
    expect(await fetchPost("nada")).toBeNull();
  });
  it("body images are lazy", () => {
    expect(sanitizeContent('<img src="a.jpg">')).toContain('loading="lazy"');
  });
});

it("requests 12 posts per page and keeps the selected category", async () => {
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ posts: [], total_pages: 1 })));
  await fetchPosts(2, "hair");
  expect(fetch.mock.calls[0]?.[0]).toBe("https://app.getdexseo.com/api/v1/posts?page=2&per_page=12&category=hair");
});

it("caches for five minutes and serves the last good answer when Dex fails", async () => {
  let clock = 1000;
  vi.spyOn(Date, "now").mockImplementation(() => clock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ posts: [post], page: 1, total_pages: 1 })));
  await fetchPosts(1);
  clock += 299999;
  await fetchPosts(1);
  expect(fetch).toHaveBeenCalledTimes(1);
  clock += 1;
  fetch.mockRejectedValue(new Error("Temporary service failure"));
  const fallback = await fetchPosts(1);
  expect(fetch).toHaveBeenCalledTimes(2);
  expect(fallback.posts[0]?.slug).toBe("acne");
});


it("reads every published-post page for the sitemap", async () => {
  const fetch = vi.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response(JSON.stringify({ posts: [post], total_pages: 2 })))
    .mockResolvedValueOnce(new Response(JSON.stringify({ posts: [{ ...post, id: "2", slug: "melasma" }], total_pages: 2 })));
  expect((await fetchAllPosts()).map(p => p.slug)).toEqual(["acne", "melasma"]);
  expect(fetch.mock.calls[1]?.[0]).toBe("https://app.getdexseo.com/api/v1/posts?page=2&per_page=100");
});

it("does not return a partial sitemap when a later page fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response(JSON.stringify({ posts: [post], total_pages: 2 })))
    .mockResolvedValueOnce(new Response("Error", { status: 500 }));
  await expect(fetchAllPosts()).rejects.toThrow("Dex 500");
});

it("remembers unknown slugs so repeated visits do not use up the request limit", async () => {
  const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("{}", { status: 404 }));
  expect(await fetchPost("nada")).toBeNull();
  expect(await fetchPost("nada")).toBeNull();
  expect(fetch).toHaveBeenCalledTimes(1);
});

it("waits for retry-after before asking Dex again, serving the last good copy", async () => {
  let clock = 1000;
  vi.spyOn(Date, "now").mockImplementation(() => clock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response(JSON.stringify({ posts: [post], total_pages: 1 })));
  await fetchPosts(1);
  clock += 300000;
  fetch.mockImplementation(async () => new Response("{}", { status: 429, headers: { "retry-after": "60" } }));
  expect((await fetchPosts(1)).posts[0]?.slug).toBe("acne");
  clock += 59999;
  expect((await fetchPosts(1)).posts[0]?.slug).toBe("acne");
  expect(fetch).toHaveBeenCalledTimes(2);
  clock += 1;
  await fetchPosts(1);
  expect(fetch).toHaveBeenCalledTimes(3);
});
