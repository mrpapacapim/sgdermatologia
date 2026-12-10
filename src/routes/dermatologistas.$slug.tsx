import { createFileRoute, notFound } from "@tanstack/react-router";
import { setResponseStatus } from "@tanstack/react-start/server";
import { createIsomorphicFn } from "@tanstack/react-start";

import { AgendarButton, SitePage } from "@/components/site/agendar";
import { CLINIC } from "@/content/site";
import { DOCTORS, doctorBySlug } from "@/content/medicos";
import { TREATMENTS } from "@/content/tratamentos";
import {
  abs,
  breadcrumbSchema,
  clip,
  clinicSchema,
  graph,
  jsonLd,
  napFrom,
  pageHead,
  physicianSchema,
  settingsFromMatches,
} from "@/lib/seo";
import { useNap } from "@/lib/use-nap";

const mark404 = createIsomorphicFn()
  .server(() => setResponseStatus(404))
  .client(() => {});

export const Route = createFileRoute("/dermatologistas/$slug")({
  loader: ({ params }) => {
    const d = doctorBySlug(params.slug);
    if (!d) {
      mark404();
      throw notFound();
    }
    return d;
  },
  head: ({ loaderData: d, matches }) => {
    if (!d)
      return {
        meta: [
          { title: "Página não encontrada | SG Dermatologia" },
          { name: "robots", content: "noindex" },
        ],
      };
    const path = `/dermatologistas/${d.slug}`;
    return {
      ...pageHead({
        title: `${d.name} | Dermatologista em Manaus | SG Dermatologia`,
        description: clip(d.summary),
        path,
        image: d.image,
        imageAlt: d.imageAlt,
        type: "profile",
      }),
      scripts: [
        jsonLd(
          graph(
            {
              "@type": "ProfilePage",
              url: abs(path),
              inLanguage: "pt-BR",
              mainEntity: { "@id": `${abs(path)}#medico` },
            },
            physicianSchema(d),
            clinicSchema([], napFrom(settingsFromMatches(matches))),
            breadcrumbSchema([
              { name: "Início", path: "/" },
              { name: "Dermatologistas", path: "/dermatologistas" },
              { name: d.name, path },
            ]),
          ),
        ),
      ],
    };
  },
  component: DoctorPage,
  notFoundComponent: () => (
    <SitePage>
      <main className="container-page py-20">
        <h1 className="font-display text-3xl">Página não encontrada</h1>
        <a href="/" className="mt-6 inline-block underline underline-offset-4">
          Voltar ao início
        </a>
      </main>
    </SitePage>
  ),
});

function DoctorPage() {
  const d = Route.useLoaderData();
  const treatments = TREATMENTS.filter((t) => t.doctors.includes(d.slug));
  const others = DOCTORS.filter((o) => o.slug !== d.slug);
  const nap = useNap();

  return (
    <SitePage>
      <main className="container-page py-12">
        <article className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[2fr_3fr]">
          <img
            src={d.image}
            alt={d.imageAlt}
            width={800}
            height={1000}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-lg object-cover"
          />
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {d.role} · Manaus-AM
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{d.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {[d.role, d.crm, d.rqe].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-6 text-lg leading-relaxed">{d.summary}</p>

            <h2 className="mt-10 font-display text-2xl">Formação e atuação</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {d.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-2xl">Áreas de atuação</h2>
            <p className="mt-3">{d.areas.join(" · ")}</p>

            {treatments.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-2xl">Tratamentos com {d.name}</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {treatments.map((t) => (
                    <li key={t.slug}>
                      <a href={`/tratamentos/${t.slug}`} className="underline underline-offset-4">
                        {t.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-10 font-display text-2xl">Onde atende</h2>
            <p className="mt-3">
              {CLINIC.name} — {CLINIC.address.full}.
              {nap.phoneE164 && (
                <>
                  {" "}
                  Telefone e WhatsApp:{" "}
                  <a href={`tel:${nap.phoneE164}`} className="underline underline-offset-4">
                    {nap.phoneDisplay}
                  </a>
                  .
                </>
              )}
            </p>
            <p className="mt-3">
              Instagram:{" "}
              <a
                href={d.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {d.instagram.handle}
              </a>
            </p>

            <div className="mt-8">
              <AgendarButton source={`medico_${d.slug}`} label={`Agendar com ${d.name}`} />
            </div>

            {others.length > 0 && (
              <p className="mt-10 text-sm text-muted-foreground">
                Também atende na SG:{" "}
                {others.map((o) => (
                  <a
                    key={o.slug}
                    href={`/dermatologistas/${o.slug}`}
                    className="underline underline-offset-4"
                  >
                    {o.name}
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      </main>
    </SitePage>
  );
}
