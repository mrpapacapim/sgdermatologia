import sanitizeHtml from "sanitize-html";

import type { DexCategory, DexPost, DexPostList } from "./dex";
import { withDisplayDates } from "./blog-dates";

const BASE = "https://app.getdexseo.com/api/v1";
const TTL_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 8000;
/** Após uma falha, espera antes de consultar o Dex de novo (a cópia antiga continua no ar). */
const RETRY_MS = 30 * 1000;
/** Limite de entradas, para endereços inventados por robôs não encherem a memória. */
const MAX_ENTRIES = 500;

export class DexNotFound extends Error {}

type Entry = { at: number; value?: unknown; missing?: boolean; retryAt?: number };
const cache = new Map<string, Entry>();

export function clearDexCache() {
  cache.clear();
}

function remember(path: string, entry: Entry) {
  cache.delete(path);
  if (cache.size >= MAX_ENTRIES) cache.delete(cache.keys().next().value as string);
  cache.set(path, entry);
}

function read<T>(path: string, entry: Entry): T {
  if (entry.missing) throw new DexNotFound(path);
  return entry.value as T;
}

/** `retry-after` em segundos; sem ele, o intervalo padrão. */
function retryDelay(res: Response) {
  const seconds = Number(res.headers.get("retry-after"));
  return seconds > 0 ? seconds * 1000 : RETRY_MS;
}

/** GET from Dex with a 5-minute cache; on failure, serve the last good copy. */
export async function dexGet<T>(path: string): Promise<T> {
  const hit = cache.get(path);
  if (hit && (Date.now() - hit.at < TTL_MS || Date.now() < (hit.retryAt ?? 0))) return read<T>(path, hit);
  const key = process.env["DEX_API_KEY"];
  let delay = RETRY_MS;
  try {
    if (!key) throw new Error("DEX_API_KEY is not set");
    const res = await fetch(`${BASE}${path}`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (res.status === 404) {
      remember(path, { at: Date.now(), missing: true });
      throw new DexNotFound(path);
    }
    if (res.status === 429) delay = retryDelay(res);
    if (!res.ok) throw new Error(`Dex ${res.status} for ${path}`);
    const value = (await res.json()) as T;
    remember(path, { at: Date.now(), value });
    return value;
  } catch (err) {
    if (err instanceof DexNotFound) throw err;
    console.error(err);
    if (hit) {
      hit.retryAt = Date.now() + delay;
      return read<T>(path, hit);
    }
    throw err;
  }
}

const ALLOWED = ["h2", "h3", "p", "ul", "ol", "li", "a", "strong", "em", "blockquote", "table", "thead", "tbody", "tr", "th", "td", "figure", "img", "figcaption", "br"];

export function sanitizeContent(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED,
    allowedAttributes: { "*": ["class"], a: ["href"], img: ["src", "alt", "width", "height", "loading"] },
    transformTags: { img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }) },
  });
}

export async function fetchPosts(page: number, category?: string): Promise<DexPostList> {
  const q = new URLSearchParams({ page: String(page), per_page: "12" });
  if (category) q.set("category", category);
  return dexGet<DexPostList>(`/posts?${q}`);
}

export async function fetchPost(slug: string): Promise<DexPost | null> {
  try {
    const { post } = await dexGet<{ post: DexPost }>(`/posts/${encodeURIComponent(slug)}`);
    return { ...post, content: post.content ? { html: sanitizeContent(post.content.html) } : null };
  } catch (err) {
    if (err instanceof DexNotFound) return null;
    throw err;
  }
}

export async function fetchCategories(): Promise<DexCategory[]> {
  return (await dexGet<{ categories: DexCategory[] }>("/categories")).categories;
}

export async function fetchAllPosts(): Promise<DexPost[]> {
  const all: DexPost[] = [];
  for (let page = 1; ; page++) {
    const r = await dexGet<DexPostList>(`/posts?page=${page}&per_page=100`);
    all.push(...r.posts);
    if (page >= r.total_pages) break;
  }
  return all;
}

/** Todos os posts com as datas exibidas no site (ver blog-dates.ts). */
export async function fetchAllPostsDated(): Promise<DexPost[]> {
  const all = await fetchAllPosts();
  return withDisplayDates(all, all);
}

/** Aplica as datas exibidas a alguns posts; se a lista completa falhar, usa os próprios posts. */
export async function datePosts(posts: DexPost[]): Promise<DexPost[]> {
  const all = await fetchAllPosts().catch((e) => {
    console.error(e);
    return posts;
  });
  return withDisplayDates(posts, all);
}
