import { describe, expect, it } from "vitest";

import { backdateMap, withDisplayDate, withDisplayDates } from "../lib/blog-dates";
import type { DexPost } from "../lib/dex";

const post = (slug: string, published_at: string, json_ld?: string): DexPost => ({
  id: slug, slug, title: slug, featured_image: null, category: null, author: null, published_at, json_ld,
});

describe("datas retroativas", () => {
  const all = [
    post("c", "2026-12-30T10:00:00.000Z"),
    post("a", "2026-12-28T10:00:00.000Z"),
    post("b", "2026-12-29T10:00:00.000Z"),
  ];

  it("dá datas no passado em ordem de publicação, 7 dias entre cada", () => {
    const map = backdateMap(all);
    expect(map.get("a")).toBe("2026-10-05T12:00:00.000Z");
    expect(map.get("b")).toBe("2026-10-12T12:00:00.000Z");
    expect(map.get("c")).toBe("2026-10-19T12:00:00.000Z");
  });

  it("não muda a data dos antigos quando chega um post novo", () => {
    const before = backdateMap(all);
    const after = backdateMap([...all, post("d", "2026-12-31T10:00:00.000Z")]);
    for (const slug of ["a", "b", "c"]) expect(after.get(slug)).toBe(before.get(slug));
  });

  it("nunca usa data depois da real", () => {
    const map = backdateMap([post("x", "2026-09-01T00:00:00.000Z")]);
    expect(map.get("x")).toBe("2026-09-01T00:00:00.000Z");
  });

  it("troca a data no post e no JSON-LD", () => {
    const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", datePublished: "2026-12-28", dateModified: "2026-12-28", author: { name: "SG" } });
    const p = withDisplayDate(post("a", "2026-12-28T10:00:00.000Z", ld), backdateMap(all));
    expect(p.published_at).toBe("2026-10-05T12:00:00.000Z");
    expect(p.modified_at).toBe("2026-10-05T12:00:00.000Z");
    expect(p.updated_at).toBe(Date.parse("2026-10-05T12:00:00.000Z") / 1000);
    const parsed = JSON.parse(p.json_ld!);
    expect(parsed.datePublished).toBe("2026-10-05T12:00:00.000Z");
    expect(parsed.dateModified).toBe("2026-10-05T12:00:00.000Z");
    expect(parsed.author.name).toBe("SG");
  });

  it("descarta JSON-LD inválido para usar o schema de reserva", () => {
    expect(withDisplayDates([post("a", "2026-12-28T10:00:00.000Z", "{oops")], all)[0]!.json_ld).toBeNull();
  });
});
