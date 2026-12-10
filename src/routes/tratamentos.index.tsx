import { createFileRoute } from "@tanstack/react-router";

import { AgendarButton, SitePage } from "@/components/site/agendar";
import { AREA_CONTENT, CATEGORIES } from "@/content/site";
import { TREATMENTS, treatmentsByCategory } from "@/content/tratamentos";
import {
  abs,
  breadcrumbSchema,
  clinicSchema,
  graph,
  jsonLd,
  napFrom,
  pageHead,
  settingsFromMatches,
} from "@/lib/seo";

const TITLE = "Tratamentos Dermatológicos em Manaus | SG Dermatologia";
const DESC =
  "Dermatologia clínica, capilar e estética em Manaus: queda de cabelo, transplante capilar, acne, melasma, pintas, toxina botulínica, laser e mais.";

export const Route = createFileRoute("/tratamentos/")({
  head: ({ matches }) => ({
    ...pageHead({ title: TITLE, description: DESC, path: "/tratamentos" }),
    scripts: [
      jsonLd(
        graph(
          clinicSchema(TREATMENTS, napFrom(settingsFromMatches(matches))),
          {
            "@type": "ItemList",
            name: "Tratamentos da SG Dermatologia",
            itemListElement: TREATMENTS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name,
              url: abs(`/tratamentos/${t.slug}`),
            })),
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Tratamentos", path: "/tratamentos" },
          ]),
        ),
      ),
    ],
  }),
  component: TreatmentsIndex,
});

function TreatmentsIndex() {
  return (
    <SitePage>
      <main className="container-page py-14">
        <h1 className="font-display text-4xl md:text-5xl">Tratamentos dermatológicos em Manaus</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          A SG Dermatologia atende em dermatologia clínica, capilar e estética no Cristal Office
          Tower, em Manaus. Toda indicação começa por uma consulta com avaliação médica individual.
        </p>
        <div className="mt-6">
          <AgendarButton source="tratamentos_index" />
        </div>

        {CATEGORIES.map((c) => (
          <section key={c.id} className="mt-14">
            <h2 className="font-display text-3xl">{c.label}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{AREA_CONTENT[c.id].text}</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {treatmentsByCategory(c.id).map((t) => (
                <li
                  key={t.slug}
                  className="overflow-hidden rounded-lg border border-border bg-card"
                >
                  <a href={`/tratamentos/${t.slug}`} className="block">
                    <img
                      src={t.image}
                      alt={t.imageAlt}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover"
                    />
                    <div className="p-5">
                      <h3 className="text-xl font-semibold leading-snug">{t.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
                      <span className="mt-4 inline-block text-sm font-medium underline underline-offset-4">
                        Saiba mais
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </SitePage>
  );
}
