import { createFileRoute } from "@tanstack/react-router";

import { LeadDialogProvider } from "@/components/lead-dialog";
import { CookieBanner } from "@/components/site/cookie-banner";
import { FAQ_ITEMS, ProtoPage } from "@/components/site/proto-page";

import { DOCTORS } from "@/content/medicos";
import { TREATMENTS } from "@/content/tratamentos";
import {
  clinicSchema,
  faqSchema,
  graph,
  jsonLd,
  napFrom,
  pageHead,
  physicianSchema,
  settingsFromMatches,
  websiteSchema,
} from "@/lib/seo";

const TITLE = "Dermatologista em Manaus | SG Dermatologia";
const DESCRIPTION =
  "Clínica de dermatologia em Manaus: consulta, tricologia, transplante capilar, acne, melasma, pintas e estética com o Dr. Sidharta Gadelha e a Dra. Gabriela Dutra.";

/** Só entram no schema perguntas com resposta confirmada pela clínica. */
const PUBLISHED_FAQ = FAQ_ITEMS.filter((f) => !/a ser confirmada|pendente/i.test(f.a));

export const Route = createFileRoute("/")({
  head: ({ matches }) => ({
    ...pageHead({ title: TITLE, description: DESCRIPTION, path: "/" }),
    scripts: [
      jsonLd(
        graph(
          websiteSchema(),
          clinicSchema(TREATMENTS, napFrom(settingsFromMatches(matches))),
          ...DOCTORS.map(physicianSchema),
          faqSchema(PUBLISHED_FAQ),
        ),
      ),
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <LeadDialogProvider>
      <ProtoPage />
      <CookieBanner />
    </LeadDialogProvider>
  );
}
