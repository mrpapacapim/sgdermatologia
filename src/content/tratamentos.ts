/**
 * Páginas de tratamento (SEO local + GEO).
 *
 * Cada item vira uma página em /tratamentos/<slug>, entra no sitemap, no llms.txt
 * e no schema da clínica. Os textos foram escritos a partir do conteúdo já aprovado
 * do site, em linguagem informativa e sem promessa de resultado (Resolução CFM
 * 2.336/2023). REVISAR COM A CLÍNICA antes de expandir ou alterar o conteúdo médico.
 */
import casoPintas from "@/assets/cases/pintas.jpg";
import casoAcne from "@/assets/cases/acne.jpg";
import casoDermatite from "@/assets/cases/dermatite.jpg";
import casoMelasma from "@/assets/cases/melasma.jpg";
import casoUnhas from "@/assets/cases/unhas.jpg";
import casoTricoscopia from "@/assets/cases/tricoscopia.jpg";
import casoCouroCabeludo from "@/assets/cases/couro-cabeludo.jpg";
import casoTransplanteAsset from "@/assets/cases/transplante-cirurgia.jpg.asset.json";
import casoToxina from "@/assets/cases/toxina.jpg";
import casoPlanoEstetico from "@/assets/cases/plano-estetico.jpg";
import casoLaser from "@/assets/cases/laser.jpg";
import casoPeeling from "@/assets/cases/peeling.jpg";

import type { ProcedureCategory } from "@/content/site";
import type { DoctorSlug } from "@/content/medicos";

export type Treatment = {
  slug: string;
  /** H1 e nome do tratamento. */
  name: string;
  category: ProcedureCategory;
  /** <title> — até ~60 caracteres, com a cidade. */
  seoTitle: string;
  /** meta description — até ~155 caracteres. */
  description: string;
  image: string;
  imageAlt: string;
  /** Resposta direta logo abaixo do H1 (trecho que buscadores e IAs citam). */
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
  evaluation: string[];
  doctors: DoctorSlug[];
  faqs: { q: string; a: string }[];
  /** Tipo schema.org do serviço. */
  schemaType: "MedicalProcedure" | "MedicalTherapy" | "DiagnosticProcedure";
  /** Condição tratada (schema.org MedicalCondition), quando houver. */
  condition?: string;
};

/** Perguntas que se repetem em todas as páginas (consulta e agendamento). */
const GENERIC_FAQS = new WeakSet<{ q: string; a: string }>();
function generic<T extends { q: string; a: string }>(faq: T) {
  GENERIC_FAQS.add(faq);
  return faq;
}

const CONSULTA_FAQ = generic({
  q: "Preciso passar por consulta antes?",
  a: "Sim. Na SG Dermatologia toda indicação parte de uma consulta dermatológica individual, que considera histórico, exame clínico e objetivos do paciente.",
});

const AGENDAR_FAQ = (nome: string) =>
  generic({
    q: `Como agendar uma avaliação para ${nome.toLowerCase()} em Manaus?`,
    a: "O agendamento é feito pelo WhatsApp da SG Dermatologia, no Cristal Office Tower (Av. Jornalista Humberto Calderaro, 455, sala 909, Manaus-AM). A equipe confirma profissional, data e horário.",
  });

export const TREATMENTS: Treatment[] = [
  /* ---------------------------- Dermatologia capilar ---------------------------- */
  {
    slug: "queda-de-cabelo",
    name: "Queda de cabelo",
    category: "capilar",
    seoTitle: "Queda de Cabelo em Manaus | Dermatologista Capilar | SG",
    description:
      "Investigação das causas da queda de cabelo com tricoscopia e plano individual, com dermatologista especializado em tricologia em Manaus.",
    image: casoTricoscopia,
    imageAlt: "Tricoscopia: exame do couro cabeludo com dermatoscópio",
    summary:
      "Na SG Dermatologia, em Manaus, a queda de cabelo é investigada pelo dermatologista com histórico clínico, exame do couro cabeludo e tricoscopia, antes de qualquer indicação de tratamento.",
    sections: [
      {
        heading: "Por que investigar a causa da queda",
        paragraphs: [
          "A queda de cabelo pode ter origens diferentes — fatores hormonais, genéticos, nutricionais, inflamatórios, uso de medicamentos ou períodos de estresse. Como cada causa pede uma conduta diferente, o tratamento começa pelo diagnóstico.",
          "A área de tricologia (dermatologia dos cabelos e do couro cabeludo) é coordenada na SG pelo Dr. Sidharta Gadelha, que tem fellowship em Tricologia pela Universidade de Miami.",
        ],
      },
      {
        heading: "Como é o acompanhamento",
        paragraphs: [
          "Depois da avaliação, o dermatologista monta um plano terapêutico individual e programa retornos para acompanhar a evolução do quadro capilar e ajustar a conduta quando necessário.",
        ],
      },
    ],
    evaluation: [
      "Histórico clínico detalhado e tempo de evolução da queda",
      "Exame do couro cabeludo e dos fios",
      "Tricoscopia (dermatoscopia do couro cabeludo)",
      "Exames complementares, quando indicados",
    ],
    doctors: ["dr-sidharta-gadelha"],
    faqs: [
      {
        q: "Qual médico trata queda de cabelo?",
        a: "O dermatologista é o médico que investiga e trata a queda de cabelo. Na SG Dermatologia, a área capilar é conduzida pelo Dr. Sidharta Gadelha (CRM-AM 9328, RQE 5425).",
      },
      {
        q: "O que é tricoscopia?",
        a: "É o exame do couro cabeludo e dos fios com dermatoscópio, que amplia a imagem e ajuda o dermatologista a identificar padrões ligados às diferentes causas de queda.",
      },
      CONSULTA_FAQ,
      AGENDAR_FAQ("Queda de cabelo"),
    ],
    schemaType: "MedicalTherapy",
    condition: "Queda de cabelo (alopecia)",
  },
  {
    slug: "transplante-capilar",
    name: "Transplante capilar",
    category: "capilar",
    seoTitle: "Transplante Capilar em Manaus | Dr. Sidharta Gadelha | SG",
    description:
      "Transplante capilar em Manaus com avaliação de indicação, planejamento cirúrgico individual e acompanhamento pelo dermatologista Dr. Sidharta Gadelha.",
    image: casoTransplanteAsset.url,
    imageAlt: "Dr. Sidharta realizando procedimento de transplante capilar em centro cirúrgico",
    summary:
      "O transplante capilar na SG Dermatologia, em Manaus, é feito pelo dermatologista Dr. Sidharta Gadelha, com fellowship em Transplante Capilar em Istambul, e começa sempre por uma avaliação de indicação.",
    sections: [
      {
        heading: "Quem pode fazer transplante capilar",
        paragraphs: [
          "Nem todo caso de queda é indicado para cirurgia. Antes do transplante, o dermatologista investiga a causa da queda, avalia a área doadora e verifica se o quadro está estável — por isso a consulta vem antes de qualquer decisão.",
        ],
      },
      {
        heading: "Planejamento e acompanhamento",
        paragraphs: [
          "Quando há indicação, o procedimento é planejado de forma individual e o paciente é acompanhado pelo médico em todas as etapas, do pré-operatório aos retornos depois da cirurgia.",
          "O próprio Dr. Sidharta passou por transplante capilar e compartilha sua experiência de antes e depois no site da clínica.",
        ],
      },
    ],
    evaluation: [
      "Investigação da causa e da estabilidade da queda",
      "Avaliação da área doadora e da área a ser tratada",
      "Planejamento cirúrgico individual",
      "Acompanhamento pós-operatório",
    ],
    doctors: ["dr-sidharta-gadelha"],
    faqs: [
      {
        q: "Quem faz transplante capilar na SG Dermatologia?",
        a: "O Dr. Sidharta Gadelha, dermatologista (CRM-AM 9328, RQE 5425) com fellowship em Transplante Capilar em Istambul, na Turquia, e fellowship em Tricologia pela Universidade de Miami.",
      },
      {
        q: "Todo paciente com calvície pode fazer transplante?",
        a: "Não. A indicação depende da causa da queda, da estabilidade do quadro e da área doadora, e é definida em consulta.",
      },
      AGENDAR_FAQ("Transplante capilar"),
    ],
    schemaType: "MedicalProcedure",
    condition: "Alopecia",
  },
  {
    slug: "doencas-do-couro-cabeludo",
    name: "Doenças do couro cabeludo",
    category: "capilar",
    seoTitle: "Doenças do Couro Cabeludo em Manaus | SG Dermatologia",
    description:
      "Diagnóstico e acompanhamento de dermatite seborreica, psoríase e alopecias do couro cabeludo com dermatologista em Manaus.",
    image: casoCouroCabeludo,
    imageAlt: "Caso clínico de rarefação capilar no couro cabeludo",
    summary:
      "A SG Dermatologia avalia e acompanha condições do couro cabeludo como dermatite seborreica, psoríase e alopecias, com exame clínico e apoio de equipamentos dermatológicos.",
    sections: [
      {
        heading: "Condições mais comuns",
        paragraphs: [
          "Coceira, descamação, vermelhidão ou falhas no cabelo podem ter causas diferentes. Dermatite seborreica, psoríase e as várias formas de alopecia estão entre as condições que o dermatologista investiga.",
          "O diagnóstico orienta a conduta e a rotina de cuidados, e o acompanhamento permite ajustar o plano ao longo do tempo.",
        ],
      },
    ],
    evaluation: [
      "Exame do couro cabeludo com apoio de equipamentos dermatológicos",
      "Histórico de sintomas e possíveis desencadeantes",
      "Orientação de rotina e plano de cuidado",
    ],
    doctors: ["dr-sidharta-gadelha", "dra-gabriela-dutra"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Doenças do couro cabeludo")],
    schemaType: "MedicalTherapy",
    condition: "Dermatite seborreica, psoríase do couro cabeludo e alopecias",
  },

  /* ---------------------------- Dermatologia clínica ---------------------------- */
  {
    slug: "avaliacao-de-pintas-e-dermatoscopia",
    name: "Avaliação de pintas e dermatoscopia",
    category: "clinica",
    seoTitle: "Avaliação de Pintas e Dermatoscopia em Manaus | SG",
    description:
      "Exame de pintas e lesões com dermatoscopia e acompanhamento ao longo do tempo para rastreamento precoce, com dermatologista em Manaus.",
    image: casoPintas,
    imageAlt: "Exame dermatoscópico de lesão pigmentada na pele",
    summary:
      "Na SG Dermatologia, pintas e lesões de pele são avaliadas com dermatoscopia e acompanhadas ao longo do tempo, com foco no rastreamento precoce de alterações.",
    sections: [
      {
        heading: "O que é a dermatoscopia",
        paragraphs: [
          "A dermatoscopia é um exame feito no consultório com um aparelho que amplia e ilumina a pele, permitindo ao dermatologista observar estruturas que não aparecem a olho nu.",
          "Ela ajuda a avaliar pintas, manchas e outras lesões e a decidir quais precisam de acompanhamento ou investigação complementar.",
        ],
      },
      {
        heading: "Quando procurar o dermatologista",
        paragraphs: [
          "Pintas novas, que mudam de cor, tamanho ou formato, que coçam ou sangram merecem avaliação. O exame periódico da pele também é uma forma de acompanhamento.",
        ],
      },
    ],
    evaluation: [
      "Exame dermatológico da pele",
      "Dermatoscopia das lesões",
      "Acompanhamento das lesões ao longo do tempo",
      "Investigação complementar, quando indicada",
    ],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [
      {
        q: "A dermatoscopia dói?",
        a: "Não. É um exame não invasivo, feito com o aparelho apoiado sobre a pele durante a consulta.",
      },
      AGENDAR_FAQ("Avaliação de pintas"),
    ],
    schemaType: "DiagnosticProcedure",
    condition: "Lesões pigmentadas e pintas (nevos)",
  },
  {
    slug: "acne",
    name: "Acne",
    category: "clinica",
    seoTitle: "Tratamento de Acne em Manaus | Dermatologista | SG",
    description:
      "Avaliação das diferentes formas de acne, inflamação e cicatrizes, com tratamento individualizado por dermatologista em Manaus.",
    image: casoAcne,
    imageAlt: "Caso clínico de acne na face com lesões inflamatórias",
    summary:
      "A SG Dermatologia, em Manaus, avalia as diferentes formas de acne — incluindo inflamação e cicatrizes — e define um tratamento individual para cada perfil de pele.",
    sections: [
      {
        heading: "Acne tem tratamento individual",
        paragraphs: [
          "A acne aparece de formas diferentes em cada pessoa e pode envolver fatores hormonais, genéticos e de rotina. Por isso o tratamento é definido depois da avaliação do tipo de lesão, do histórico e do impacto na pele.",
          "O acompanhamento também considera a prevenção e o cuidado com cicatrizes e manchas deixadas pelas lesões.",
        ],
      },
    ],
    evaluation: [
      "Tipo e grau das lesões de acne",
      "Histórico, tratamentos anteriores e rotina de cuidados",
      "Presença de cicatrizes ou manchas",
      "Plano individual com acompanhamento",
    ],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Acne")],
    schemaType: "MedicalTherapy",
    condition: "Acne",
  },
  {
    slug: "melasma",
    name: "Melasma",
    category: "clinica",
    seoTitle: "Tratamento de Melasma em Manaus | Dermatologista | SG",
    description:
      "Diagnóstico e acompanhamento do melasma e de manchas na pele, com plano individual por dermatologista em Manaus.",
    image: casoMelasma,
    imageAlt: "Caso clínico de melasma com manchas castanhas na face",
    summary:
      "Na SG Dermatologia, o melasma é tratado como uma condição crônica: o dermatologista investiga os fatores envolvidos e acompanha as manchas de forma contínua.",
    sections: [
      {
        heading: "Por que o melasma exige acompanhamento",
        paragraphs: [
          "O melasma provoca manchas acastanhadas, principalmente no rosto, e está ligado a fatores como exposição solar e alterações hormonais. Por ser uma condição que tende a voltar, o cuidado é contínuo.",
          "O plano é construído a partir da origem das manchas, do histórico e da rotina de cada paciente.",
        ],
      },
    ],
    evaluation: [
      "Diagnóstico do tipo de mancha",
      "Fatores associados (sol, hormônios, histórico)",
      "Rotina de fotoproteção e cuidados",
      "Acompanhamento individual",
    ],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Melasma")],
    schemaType: "MedicalTherapy",
    condition: "Melasma",
  },
  {
    slug: "rosacea",
    name: "Rosácea",
    category: "clinica",
    seoTitle: "Tratamento de Rosácea em Manaus | Dermatologista | SG",
    description:
      "Diagnóstico clínico da rosácea e orientação sobre fatores desencadeantes, com acompanhamento por dermatologista em Manaus.",
    image: casoMelasma,
    imageAlt: "Avaliação dermatológica da pele do rosto",
    summary:
      "A SG Dermatologia faz o diagnóstico clínico da rosácea e orienta o paciente sobre os fatores que desencadeiam as crises, com acompanhamento individual.",
    sections: [
      {
        heading: "Controle da rosácea",
        paragraphs: [
          "A rosácea é uma condição crônica que causa vermelhidão no rosto e pode vir com sensibilidade e lesões parecidas com acne. O manejo envolve identificar os gatilhos de cada paciente e definir o tratamento clínico adequado.",
        ],
      },
    ],
    evaluation: [
      "Diagnóstico clínico",
      "Identificação de fatores desencadeantes",
      "Plano de cuidado e acompanhamento",
    ],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Rosácea")],
    schemaType: "MedicalTherapy",
    condition: "Rosácea",
  },
  {
    slug: "dermatites",
    name: "Dermatites",
    category: "clinica",
    seoTitle: "Tratamento de Dermatite em Manaus | Dermatologista | SG",
    description:
      "Investigação de sintomas, gatilhos e formas de dermatite, com foco em controle clínico e qualidade de vida, em Manaus.",
    image: casoDermatite,
    imageAlt: "Caso clínico de dermatite na pele do braço",
    summary:
      "Na SG Dermatologia, as dermatites são investigadas a partir dos sintomas e dos possíveis gatilhos, com foco no controle clínico e na qualidade de vida.",
    sections: [
      {
        heading: "Diferentes formas de dermatite",
        paragraphs: [
          "Dermatite é o nome dado a inflamações da pele que podem ter causas diferentes, como a dermatite atópica, a de contato e a seborreica. Identificar a forma e os desencadeantes orienta o tratamento.",
        ],
      },
    ],
    evaluation: [
      "Histórico de sintomas e crises",
      "Investigação de possíveis gatilhos",
      "Plano de tratamento e cuidados diários",
    ],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Dermatite")],
    schemaType: "MedicalTherapy",
    condition: "Dermatite",
  },
  {
    slug: "alteracoes-nas-unhas",
    name: "Alterações nas unhas",
    category: "clinica",
    seoTitle: "Dermatologista para Unhas em Manaus | SG Dermatologia",
    description:
      "Diagnóstico e tratamento de alterações nas unhas de origem infecciosa, inflamatória ou sistêmica, com dermatologista em Manaus.",
    image: casoUnhas,
    imageAlt: "Caso clínico de alteração ungueal nas unhas das mãos",
    summary:
      "A SG Dermatologia avalia alterações nas unhas para identificar se a origem é infecciosa, inflamatória ou sistêmica e definir o tratamento adequado.",
    sections: [
      {
        heading: "Unhas também são área do dermatologista",
        paragraphs: [
          "Mudanças de cor, espessura, formato ou descolamento das unhas podem ter várias causas, de micoses a doenças inflamatórias da pele. O exame das unhas orienta o diagnóstico.",
        ],
      },
    ],
    evaluation: ["Exame das unhas", "Investigação da origem da alteração", "Plano de tratamento"],
    doctors: ["dra-gabriela-dutra", "dr-sidharta-gadelha"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Alterações nas unhas")],
    schemaType: "MedicalTherapy",
    condition: "Doenças das unhas",
  },

  /* ---------------------------- Dermatologia estética ---------------------------- */
  {
    slug: "toxina-botulinica",
    name: "Toxina botulínica",
    category: "estetica",
    seoTitle: "Toxina Botulínica em Manaus | Dermatologista | SG",
    description:
      "Toxina botulínica com indicação médica e avaliação individual da dinâmica facial, aplicada por dermatologista em Manaus.",
    image: casoToxina,
    imageAlt: "Preparo médico de injetáveis estéticos em ambiente clínico",
    summary:
      "Na SG Dermatologia, a toxina botulínica é indicada pelo dermatologista depois da avaliação individual da dinâmica facial, buscando um resultado natural.",
    sections: [
      {
        heading: "Indicação começa na consulta",
        paragraphs: [
          "A toxina botulínica é usada para suavizar linhas de expressão. A dose e os pontos de aplicação são definidos depois da análise da movimentação do rosto e das expectativas de cada paciente.",
        ],
      },
    ],
    evaluation: [
      "Avaliação da dinâmica facial",
      "Histórico e possíveis contraindicações",
      "Planejamento individual da aplicação",
      "Retorno para acompanhamento",
    ],
    doctors: ["dra-gabriela-dutra"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Toxina botulínica")],
    schemaType: "MedicalProcedure",
  },
  {
    slug: "preenchimento-e-bioestimuladores",
    name: "Preenchimento e bioestimuladores de colágeno",
    category: "estetica",
    seoTitle: "Preenchimento e Bioestimuladores em Manaus | SG",
    description:
      "Preenchimento e bioestimuladores de colágeno com planejamento facial individual, respeitando proporções e naturalidade, em Manaus.",
    image: casoPlanoEstetico,
    imageAlt: "Médica apresentando plano de tratamento facial à paciente",
    summary:
      "A SG Dermatologia indica preenchimento e bioestimuladores de colágeno a partir de um planejamento facial individual, respeitando as proporções e a naturalidade do rosto.",
    sections: [
      {
        heading: "Planejamento antes de qualquer conduta",
        paragraphs: [
          "Preenchedores repõem volume em áreas específicas; bioestimuladores estimulam a produção de colágeno pela própria pele. A escolha depende da qualidade da pele, das proporções do rosto e do objetivo de cada paciente.",
        ],
      },
    ],
    evaluation: [
      "Análise das proporções faciais",
      "Avaliação da qualidade da pele",
      "Planejamento individual e acompanhamento",
    ],
    doctors: ["dra-gabriela-dutra"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Preenchimento")],
    schemaType: "MedicalProcedure",
  },
  {
    slug: "peelings",
    name: "Peelings e skincare médico",
    category: "estetica",
    seoTitle: "Peeling em Manaus | Dermatologista | SG Dermatologia",
    description:
      "Peelings e rotina de skincare prescrita por dermatologista para renovação e uniformização do tom da pele, em Manaus.",
    image: casoPeeling,
    imageAlt: "Produtos de skincare médico e peelings utilizados na clínica",
    summary:
      "Na SG Dermatologia, o tipo e a intensidade do peeling — e a rotina de skincare — são definidos pelo dermatologista de acordo com a avaliação da pele.",
    sections: [
      {
        heading: "Cada pele pede um peeling diferente",
        paragraphs: [
          "Peelings promovem a renovação da pele e ajudam a uniformizar o tom. A escolha do ativo e da intensidade depende do tipo de pele, do objetivo clínico e da época do ano.",
        ],
      },
    ],
    evaluation: [
      "Avaliação do tipo de pele",
      "Definição do tipo e da intensidade do peeling",
      "Prescrição de rotina de cuidados",
    ],
    doctors: ["dra-gabriela-dutra"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Peeling")],
    schemaType: "MedicalProcedure",
  },
  {
    slug: "laser-e-tecnologias",
    name: "Laser e tecnologias",
    category: "estetica",
    seoTitle: "Laser Dermatológico em Manaus | SG Dermatologia",
    description:
      "Laser e tecnologias para qualidade de pele, manchas e cicatrizes, com indicação criteriosa e parâmetros individuais, em Manaus.",
    image: casoLaser,
    imageAlt: "Equipamento de laser dermatológico na sala de procedimentos",
    summary:
      "A SG Dermatologia usa laser e outras tecnologias para qualidade de pele, manchas e cicatrizes, com indicação criteriosa e parâmetros definidos para cada paciente.",
    sections: [
      {
        heading: "Tecnologia com indicação médica",
        paragraphs: [
          "Os parâmetros do laser variam conforme o tipo de pele e o objetivo do tratamento. Por isso a indicação, o número de sessões e o intervalo entre elas são definidos depois da avaliação dermatológica.",
        ],
      },
    ],
    evaluation: [
      "Avaliação da pele e do objetivo do tratamento",
      "Definição dos parâmetros individuais",
      "Acompanhamento entre as sessões",
    ],
    doctors: ["dra-gabriela-dutra"],
    faqs: [CONSULTA_FAQ, AGENDAR_FAQ("Laser")],
    schemaType: "MedicalProcedure",
  },
];

export const treatmentBySlug = (slug: string) => TREATMENTS.find((t) => t.slug === slug);

/** Perguntas próprias do tratamento (sem as genéricas de consulta e agendamento). */
export const specificFaqs = (t: Treatment) => t.faqs.filter((f) => !GENERIC_FAQS.has(f));

export const treatmentsByCategory = (c: ProcedureCategory) =>
  TREATMENTS.filter((t) => t.category === c);

/** Liga os títulos dos cards da home às páginas de tratamento. */
export const CARD_TITLE_TO_SLUG: Record<string, string> = {
  "Avaliação de pintas e lesões": "avaliacao-de-pintas-e-dermatoscopia",
  Acne: "acne",
  Dermatites: "dermatites",
  "Melasma e rosácea": "melasma",
  "Alterações nas unhas": "alteracoes-nas-unhas",
  "Queda de cabelo": "queda-de-cabelo",
  "Doenças do couro cabeludo": "doencas-do-couro-cabeludo",
  "Transplante capilar": "transplante-capilar",
  "Toxina botulínica": "toxina-botulinica",
  "Preenchimento e bioestimuladores": "preenchimento-e-bioestimuladores",
  "Peelings e skincare médico": "peelings",
  "Laser e tecnologias": "laser-e-tecnologias",
};
