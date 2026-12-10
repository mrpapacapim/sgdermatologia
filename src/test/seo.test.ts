import { describe, expect, it } from "vitest";

import { buildLlmsFullTxt, buildLlmsTxt } from "../lib/llms";
import {
  abs,
  clinicSchema,
  clip,
  faqSchema,
  napFrom,
  pageHead,
  physicianSchema,
  settingsFromMatches,
} from "../lib/seo";
import { FALLBACK_SETTINGS } from "../lib/settings-defaults";
import { DOCTORS } from "../content/medicos";
import { specificFaqs, TREATMENTS } from "../content/tratamentos";

describe("SEO", () => {
  it("usa canonical e og:url absolutos", () => {
    const head = pageHead({ title: "T", description: "D", path: "/tratamentos/acne" });
    expect(head.links).toContainEqual({
      rel: "canonical",
      href: "https://www.sgdermatologia.com.br/tratamentos/acne",
    });
    expect(head.meta).toContainEqual({
      property: "og:url",
      content: "https://www.sgdermatologia.com.br/tratamentos/acne",
    });
    expect(head.meta.some((m) => "property" in m && m.property === "og:image")).toBe(true);
  });

  it("mantém endereços absolutos como estão", () => {
    expect(abs("https://www.sgdermatologia.com.br/blog/x")).toBe(
      "https://www.sgdermatologia.com.br/blog/x",
    );
  });

  it("descreve a clínica, os médicos e os serviços no schema", () => {
    const clinic = clinicSchema(TREATMENTS);
    expect(clinic.telephone).toBe("+5592984774917");
    expect(clinic.availableService).toHaveLength(TREATMENTS.length);
    const doc = physicianSchema(DOCTORS[0]!);
    expect(doc.identifier).toContainEqual({
      "@type": "PropertyValue",
      propertyID: "CRM",
      value: "CRM-AM 9328",
    });
    expect(faqSchema([{ q: "P", a: "R" }]).mainEntity[0]!.acceptedAnswer.text).toBe("R");
  });

  it("tem slugs únicos e títulos dentro do limite", () => {
    expect(new Set(TREATMENTS.map((t) => t.slug)).size).toBe(TREATMENTS.length);
    for (const t of TREATMENTS) {
      expect(t.seoTitle.length).toBeLessThanOrEqual(65);
      expect(t.description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("llms.txt", () => {
  it("lista médicos, tratamentos e artigos", () => {
    const txt = buildLlmsTxt([
      {
        id: "1",
        slug: "acne-adulta",
        title: "Acne adulta",
        featured_image: null,
        category: null,
        author: null,
        published_at: "2026-12-01T00:00:00Z",
      },
    ]);
    expect(txt.startsWith("# SG Dermatologia")).toBe(true);
    expect(txt).toContain("https://www.sgdermatologia.com.br/dermatologistas/dr-sidharta-gadelha");
    for (const t of TREATMENTS) expect(txt).toContain(`/tratamentos/${t.slug}`);
    expect(txt).toContain("https://www.sgdermatologia.com.br/blog/acne-adulta");
  });

  it("traz o conteúdo completo no llms-full.txt", () => {
    const full = buildLlmsFullTxt();
    expect(full).toContain("Fellowship em Tricologia pela Universidade de Miami");
    expect(full).toContain("Perguntas frequentes:");
  });
});

describe("dados de contato (NAP)", () => {
  const painel = {
    contact: {
      ...FALLBACK_SETTINGS.contact,
      phone_primary: "(92) 3333-4444",
      whatsapp_primary: "+55 92 99999-0000",
      instagram: "@outra.conta",
    },
    hours: { weekdays: "Segunda a sexta, 8h às 18h", saturday: "Sábado, 8h às 12h", sunday: "" },
  };

  it("usa os valores do painel no schema e no llms.txt", () => {
    const nap = napFrom(painel);
    expect(nap.phoneE164).toBe("+559233334444");
    expect(nap.whatsappUrl).toBe("https://wa.me/5592999990000");
    expect(nap.instagramUrl).toBe("https://www.instagram.com/outra.conta/");
    expect(nap.hours).toEqual(["Segunda a sexta, 8h às 18h", "Sábado, 8h às 12h"]);
    expect(clinicSchema([], nap).telephone).toBe("+559233334444");
    const txt = buildLlmsTxt([], nap);
    expect(txt).toContain("(92) 3333-4444");
    expect(txt).toContain("Segunda a sexta, 8h às 18h");
  });

  it("lê as configurações carregadas pela rota raiz e cai no padrão sem elas", () => {
    expect(settingsFromMatches([{ loaderData: { settings: painel } }])).toBe(painel);
    expect(settingsFromMatches([])).toBe(FALLBACK_SETTINGS);
  });
});

describe("conteúdo", () => {
  it("não repete perguntas genéricas no FAQPage dos tratamentos", () => {
    for (const t of TREATMENTS) {
      for (const f of specificFaqs(t)) {
        expect(f.q).not.toMatch(
          /^Preciso passar por consulta antes\?$|^Como agendar uma avaliação/,
        );
      }
    }
    const queda = TREATMENTS.find((t) => t.slug === "queda-de-cabelo")!;
    expect(specificFaqs(queda)).toHaveLength(2);
  });

  it("corta descrições sem quebrar palavras", () => {
    const text = "palavra ".repeat(40).trim();
    const out = clip(text, 155);
    expect(out.length).toBeLessThanOrEqual(155);
    expect(out.endsWith("palavra…")).toBe(true);
    expect(clip("curto")).toBe("curto");
  });

  it("não publica CRM marcado como a confirmar", () => {
    const gabriela = DOCTORS.find((d) => d.slug === "dra-gabriela-dutra")!;
    expect(gabriela.crm).toBeUndefined();
    expect(gabriela.rqe).toBe("RQE 5026");
  });
});
