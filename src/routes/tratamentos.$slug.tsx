import { createFileRoute, notFound } from "@tanstack/react-router";
import { setResponseStatus } from "@tanstack/react-start/server";
import { createIsomorphicFn } from "@tanstack/react-start";

import { AgendarButton, SitePage } from "@/components/site/agendar";
import { CATEGORIES, CLINIC, MEDICAL_DISCLAIMER } from "@/content/site";
import { doctorBySlug } from "@/content/medicos";
import { specificFaqs, treatmentBySlug, treatmentsByCategory } from "@/content/tratamentos";
import {
  breadcrumbSchema,
  clinicSchema,
  faqSchema,
  graph,
  jsonLd,
  napFrom,
  pageHead,
  physicianSchema,
  settingsFromMatches,
  treatmentSchema,
} from "@/lib/seo";
import { useNap } from "@/lib/use-nap";

const mark404 = createIsomorphicFn()
  .server(() => setResponseStatus(404))
  .client(() => {});

export const Route = createFileRoute("/tratamentos/$slug")({
  loader: ({ params }) => {
    const t = treatmentBySlug(params.slug);
    if (!t) {
      mark404();
      throw notFound();
    }
    return t;
  },
  head: ({ loaderData: t, matches }) => {
    if (!t)
      return {
        meta: [
          { title: "Tratamento não encontrado | SG Dermatologia" },
          { name: "robots", content: "noindex" },
        ],
      };
    const path = `/tratamentos/${t.slug}`;
    const doctors = t.doctors.map(doctorBySlug).filter((d) => d !== undefined);
    return {
      ...pageHead({
        title: t.seoTitle,
        description: t.description,
        path,
        image: t.image,
        imageAlt: t.imageAlt,
      }),
      scripts: [
        jsonLd(
          graph(
            treatmentSchema(t),
            clinicSchema([], napFrom(settingsFromMatches(matches))),
            ...doctors.map(physicianSchema),
            // Só perguntas próprias do tratamento: as genéricas (consulta, agendamento)
            // se repetem em todas as páginas e não entram no FAQPage.
            ...(specificFaqs(t).length ? [faqSchema(specificFaqs(t))] : []),
            breadcrumbSchema([
              { name: "Início", path: "/" },
              { name: "Tratamentos", path: "/tratamentos" },
              { name: t.name, path },
            ]),
          ),
        ),
      ],
    };
  },
  component: TreatmentPage,
  notFoundComponent: () => (
    <SitePage>
      <main className="container-page py-20">
        <h1 className="font-display text-3xl">Tratamento não encontrado</h1>
        <a href="/tratamentos" className="mt-6 inline-block underline underline-offset-4">
          Ver todos os tratamentos
        </a>
      </main>
    </SitePage>
  ),
});

function TreatmentPage() {
  const t = Route.useLoaderData();
  const doctors = t.doctors.map(doctorBySlug).filter((d) => d !== undefined);
  const area = CATEGORIES.find((c) => c.id === t.category)?.label ?? "";
  const related = treatmentsByCategory(t.category).filter((r) => r.slug !== t.slug);
  const nap = useNap();

  return (
    <SitePage>
      <main className="container-page py-12">
        <nav aria-label="Você está em" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-2">
            <li>
              <a href="/" className="hover:text-foreground">
                Início
              </a>{" "}
              /
            </li>
            <li>
              <a href="/tratamentos" className="hover:text-foreground">
                Tratamentos
              </a>{" "}
              /
            </li>
            <li aria-current="page" className="text-foreground">
              {t.name}
            </li>
          </ol>
        </nav>

        <article className="mx-auto mt-8 max-w-[70ch]">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            {area} · Manaus-AM
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
            {t.name} em Manaus
          </h1>
          <p className="mt-5 text-lg leading-relaxed">{t.summary}</p>

          <div className="mt-6">
            <AgendarButton procedure={t.name} source={`tratamento_${t.slug}`} />
          </div>

          <img
            src={t.image}
            alt={t.imageAlt}
            width={1200}
            height={800}
            fetchPriority="high"
            className="mt-10 aspect-[3/2] w-full rounded-lg object-cover"
          />

          <div className="blog-prose mt-10">
            {t.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </section>
            ))}

            <h2>O que é avaliado na consulta</h2>
            <ul>
              {t.evaluation.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>

            <h2>Quem atende</h2>
            {doctors.map((d) => (
              <p key={d.slug}>
                <a href={`/dermatologistas/${d.slug}`}>
                  <strong>{d.name}</strong>
                </a>{" "}
                — {d.role}
                {d.crm ? ` · ${d.crm}` : ""}
                {d.rqe ? ` · ${d.rqe}` : ""}. {d.headline}.
              </p>
            ))}

            <h2>Perguntas frequentes sobre {t.name.toLowerCase()}</h2>
            {t.faqs.map((f) => (
              <section key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </section>
            ))}

            <h2>Onde fica a clínica</h2>
            <p>
              {CLINIC.name}: {CLINIC.address.full}.
              {nap.phoneE164 && (
                <>
                  {" "}
                  Telefone e WhatsApp: <a href={`tel:${nap.phoneE164}`}>{nap.phoneDisplay}</a>.
                </>
              )}{" "}
              {nap.hours.slice(0, 2).join("; ")}.
            </p>
          </div>

          <div className="mt-10 rounded-lg border border-border bg-card p-6">
            <p className="font-display text-2xl">Agende sua avaliação</p>
            <p className="mt-2 text-sm text-muted-foreground">
              A indicação de qualquer tratamento é feita em consulta, após avaliação médica
              individual.
            </p>
            <div className="mt-4">
              <AgendarButton procedure={t.name} source={`tratamento_${t.slug}_final`} />
            </div>
          </div>

          {related.length > 0 && (
            <nav className="mt-12" aria-label="Tratamentos relacionados">
              <h2 className="font-display text-2xl">Outros tratamentos em {area.toLowerCase()}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <a href={`/tratamentos/${r.slug}`} className="underline underline-offset-4">
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
            {MEDICAL_DISCLAIMER}
          </p>
        </article>
      </main>
    </SitePage>
  );
}
