/**
 * Médicos da SG Dermatologia — páginas /dermatologistas/<slug>, schema Physician e llms.txt.
 * Dados retirados do conteúdo já publicado no site. Não inventar credenciais.
 */
import drSidhartaFoto from "@/assets/team/dr-sidharta.jpg.asset.json";
import draGabrielaFoto from "@/assets/team/dra-gabriela.jpg.asset.json";

import { PROFESSIONALS } from "@/content/site";

/**
 * CRM e RQE vêm de `PROFESSIONALS` (mesma fonte da home), para não divergirem.
 * Registros marcados "a confirmar" ficam de fora das páginas e do schema.
 */
function registros(name: string) {
  const pro = PROFESSIONALS.find((p) => p.name === name);
  const ok = (v?: string) => (v && !/confirmar|informar/i.test(v) ? v : undefined);
  const crm = ok(pro?.crm);
  const rqe = ok(pro?.rqe);
  return { ...(crm ? { crm } : {}), ...(rqe ? { rqe } : {}) };
}

export type DoctorSlug = "dr-sidharta-gadelha" | "dra-gabriela-dutra";

export type Doctor = {
  slug: DoctorSlug;
  name: string;
  /** Nome sem o "Dr."/"Dra." (schema). */
  givenName: string;
  familyName: string;
  role: string;
  crm?: string;
  rqe?: string;
  image: string;
  imageAlt: string;
  headline: string;
  summary: string;
  credentials: string[];
  areas: string[];
  instagram: { handle: string; url: string };
  alumniOf: string[];
};

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-sidharta-gadelha",
    name: "Dr. Sidharta Gadelha",
    givenName: "Sidharta",
    familyName: "Gadelha",
    role: "Dermatologista",
    ...registros("Dr. Sidharta Gadelha"),
    image: drSidhartaFoto.url,
    imageAlt: "Dr. Sidharta Gadelha, dermatologista da SG Dermatologia em Manaus",
    headline: "Coordenador do ambulatório de Tricologia da Residência de Dermatologia da FMT-HVD",
    summary:
      "O Dr. Sidharta Gadelha é dermatologista em Manaus (CRM-AM 9328, RQE 5425), com atuação em dermatologia clínica, tricologia, dermatologia capilar e transplante capilar. Atende na SG Dermatologia, no Cristal Office Tower.",
    credentials: [
      "Médico formado pela Universidade Médica Estatal de Kursk, na Rússia",
      "Diploma revalidado pela Universidade Federal de Brasília (UnB)",
      "Residência médica em Dermatologia pela Fundação de Medicina Tropical Doutor Heitor Vieira Dourado (FMT-HVD)",
      "Fellowship em Tricologia pela Universidade de Miami, nos EUA",
      "Fellowship em Transplante Capilar em Istambul, na Turquia",
      "Coordenador do ambulatório de Tricologia da Residência médica de Dermatologia na FMT-HVD",
    ],
    areas: ["Dermatologia clínica", "Tricologia", "Dermatologia capilar", "Transplante capilar"],
    instagram: {
      handle: "@dr.sidharta_gadelha",
      url: "https://www.instagram.com/dr.sidharta_gadelha/",
    },
    alumniOf: [
      "Universidade Médica Estatal de Kursk",
      "Fundação de Medicina Tropical Doutor Heitor Vieira Dourado",
      "University of Miami",
    ],
  },
  {
    slug: "dra-gabriela-dutra",
    name: "Dra. Gabriela Dutra",
    givenName: "Gabriela",
    familyName: "Dutra",
    role: "Dermatologista",
    // CRM pendente de confirmação pela clínica (em PROFESSIONALS está "a confirmar").
    ...registros("Dra. Gabriela Dutra"),
    image: draGabrielaFoto.url,
    imageAlt: "Dra. Gabriela Dutra, dermatologista da SG Dermatologia em Manaus",
    headline: "Coordenadora de Dermatologia do Hospital Delphina",
    summary:
      "A Dra. Gabriela Dutra é dermatologista em Manaus (RQE 5026), com atuação em dermatologia clínica, dermatologia estética e dermatoscopia. É coordenadora de Dermatologia do Hospital Delphina e atende na SG Dermatologia, no Cristal Office Tower.",
    credentials: ["Coordenadora de Dermatologia do Hospital Delphina", "Preceptora na FMT · SBD"],
    areas: ["Dermatologia clínica", "Dermatologia estética", "Dermatoscopia", "Docência médica"],
    instagram: {
      handle: "@gabrieladutradermato",
      url: "https://www.instagram.com/gabrieladutradermato/",
    },
    alumniOf: [],
  },
];

export const doctorBySlug = (slug: string) => DOCTORS.find((d) => d.slug === slug);
