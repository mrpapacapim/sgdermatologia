/**
 * Gera /llms.txt (resumo com links) e /llms-full.txt (conteúdo completo) a partir dos
 * mesmos dados das páginas, para que assistentes de IA citem informações corretas.
 * Formato: https://llmstxt.org
 */
import { CATEGORIES, CLINIC, MEDICAL_DISCLAIMER } from "@/content/site";
import { DOCTORS } from "@/content/medicos";
import { TREATMENTS, treatmentsByCategory } from "@/content/tratamentos";
import { abs, NAP, type Nap } from "@/lib/seo";
import type { DexPost } from "@/lib/dex";

const ABOUT = `A ${CLINIC.name} é uma clínica de dermatologia em Manaus (Amazonas, Brasil), no Edifício Cristal Office Tower. Atende em dermatologia clínica, dermatologia capilar (tricologia e transplante capilar) e dermatologia estética. Toda indicação de tratamento parte de uma consulta com avaliação médica individual.`;

function facts(nap: Nap) {
  return [
    `- Nome: ${CLINIC.name}`,
    `- Especialidade: Dermatologia`,
    `- Endereço: ${CLINIC.address.full}`,
    ...(nap.phoneDisplay
      ? [
          `- Telefone e WhatsApp: ${nap.phoneDisplay}${nap.whatsappUrl ? ` (${nap.whatsappUrl})` : ""}`,
        ]
      : []),
    `- Horário: ${nap.hours.join("; ")}`,
    `- Agendamento: pelo WhatsApp ou pelo formulário em ${abs("/#agendar")}`,
    `- Instagram: ${nap.instagramUrl}`,
    `- Site: ${abs("/")}`,
  ].join("\n");
}

function doctorLine(d: (typeof DOCTORS)[number]) {
  const ids = [d.crm, d.rqe].filter(Boolean).join(", ");
  return `- [${d.name}](${abs(`/dermatologistas/${d.slug}`)}): ${d.role}${ids ? ` (${ids})` : ""}. ${d.headline}. Áreas: ${d.areas.join(", ")}.`;
}

export function buildLlmsTxt(posts: DexPost[] = [], nap: Nap = NAP) {
  const parts = [
    `# ${CLINIC.name}`,
    "",
    `> ${ABOUT}`,
    "",
    "## Dados da clínica",
    "",
    facts(nap),
    "",
    "## Dermatologistas",
    "",
    ...DOCTORS.map(doctorLine),
    "",
  ];
  for (const c of CATEGORIES) {
    parts.push(`## Tratamentos — ${c.label}`, "");
    for (const t of treatmentsByCategory(c.id)) {
      parts.push(`- [${t.name} em Manaus](${abs(`/tratamentos/${t.slug}`)}): ${t.summary}`);
    }
    parts.push("");
  }
  if (posts.length) {
    parts.push("## Artigos do blog", "");
    for (const p of posts.slice(0, 50)) {
      parts.push(
        `- [${p.title}](${abs(`/blog/${p.slug}`)})${p.description ? `: ${p.description}` : ""}`,
      );
    }
    parts.push("");
  }
  parts.push(
    "## Optional",
    "",
    `- [Conteúdo completo para IAs](${abs("/llms-full.txt")}): todos os tratamentos, médicos e perguntas frequentes em texto`,
    `- [Todos os tratamentos](${abs("/tratamentos")})`,
    `- [Dermatologistas](${abs("/dermatologistas")})`,
    `- [Política de Privacidade](${abs("/privacidade")})`,
    "",
    `Aviso: ${MEDICAL_DISCLAIMER}`,
    "",
  );
  return parts.join("\n");
}

export function buildLlmsFullTxt(nap: Nap = NAP) {
  const parts = [
    `# ${CLINIC.name} — conteúdo completo`,
    "",
    `> ${ABOUT}`,
    "",
    "## Dados da clínica",
    "",
    facts(nap),
    "",
  ];

  parts.push("## Dermatologistas", "");
  for (const d of DOCTORS) {
    parts.push(
      `### ${d.name}`,
      "",
      `Página: ${abs(`/dermatologistas/${d.slug}`)}`,
      "",
      d.summary,
      "",
    );
    parts.push("Formação e atuação:", ...d.credentials.map((c) => `- ${c}`), "");
    parts.push(`Instagram: ${d.instagram.url}`, "");
  }

  parts.push("## Tratamentos", "");
  for (const t of TREATMENTS) {
    const area = CATEGORIES.find((c) => c.id === t.category)?.label ?? "";
    const docs = DOCTORS.filter((d) => t.doctors.includes(d.slug)).map((d) => d.name);
    parts.push(
      `### ${t.name} em Manaus`,
      "",
      `Página: ${abs(`/tratamentos/${t.slug}`)}`,
      `Área: ${area}`,
      `Médicos: ${docs.join(", ")}`,
      "",
      t.summary,
      "",
    );
    for (const s of t.sections)
      parts.push(`#### ${s.heading}`, "", ...s.paragraphs.flatMap((p) => [p, ""]));
    parts.push("O que é avaliado na consulta:", ...t.evaluation.map((e) => `- ${e}`), "");
    parts.push("Perguntas frequentes:", "");
    for (const f of t.faqs) parts.push(`**${f.q}**`, f.a, "");
  }

  parts.push(`Aviso: ${MEDICAL_DISCLAIMER}`, "");
  return parts.join("\n");
}

export const TEXT_HEADERS = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "public, max-age=3600",
  "x-robots-tag": "noindex",
};
