import { createFileRoute } from "@tanstack/react-router";

import { AgendarButton, SitePage } from "@/components/site/agendar";
import { DOCTORS } from "@/content/medicos";
import {
  abs,
  breadcrumbSchema,
  clinicSchema,
  graph,
  jsonLd,
  napFrom,
  pageHead,
  physicianSchema,
  settingsFromMatches,
} from "@/lib/seo";

const TITLE = "Dermatologistas em Manaus | SG Dermatologia";
const DESC =
  "Conheça os dermatologistas da SG Dermatologia em Manaus: Dr. Sidharta Gadelha (tricologia e transplante capilar) e Dra. Gabriela Dutra (dermatologia clínica e estética).";

export const Route = createFileRoute("/dermatologistas/")({
  head: ({ matches }) => ({
    ...pageHead({ title: TITLE, description: DESC, path: "/dermatologistas" }),
    scripts: [
      jsonLd(
        graph(
          clinicSchema([], napFrom(settingsFromMatches(matches))),
          ...DOCTORS.map(physicianSchema),
          {
            "@type": "ItemList",
            name: "Dermatologistas da SG Dermatologia",
            itemListElement: DOCTORS.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: d.name,
              url: abs(`/dermatologistas/${d.slug}`),
            })),
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Dermatologistas", path: "/dermatologistas" },
          ]),
        ),
      ),
    ],
  }),
  component: DoctorsIndex,
});

function DoctorsIndex() {
  return (
    <SitePage>
      <main className="container-page py-14">
        <h1 className="font-display text-4xl md:text-5xl">Dermatologistas em Manaus</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Os médicos da SG Dermatologia atendem no Cristal Office Tower, em Manaus. Toda indicação
          de tratamento parte de uma consulta com avaliação individual.
        </p>

        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {DOCTORS.map((d) => (
            <li key={d.slug} className="overflow-hidden rounded-lg border border-border bg-card">
              <a href={`/dermatologistas/${d.slug}`} className="grid sm:grid-cols-[200px_1fr]">
                <img
                  src={d.image}
                  alt={d.imageAlt}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="font-display text-2xl md:text-3xl">{d.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[d.role, d.crm, d.rqe].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-4">{d.headline}.</p>
                  <p className="mt-2 text-sm text-muted-foreground">{d.areas.join(" · ")}</p>
                  <span className="mt-4 inline-block text-sm font-medium underline underline-offset-4">
                    Ver perfil completo
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <AgendarButton source="dermatologistas_index" />
        </div>
      </main>
    </SitePage>
  );
}
