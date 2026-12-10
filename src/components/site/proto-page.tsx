import { useEffect, useRef, useState } from "react";

import heroAsset from "@/assets/hero-consulta.jpg.asset.json";
import storyAsset from "@/assets/story-consulta.jpg.asset.json";

import medDermatoscopy from "@/assets/med-dermatoscopy.jpg";
import resultAntes from "@/assets/results/sidharta-antes.jpg.asset.json";
import resultDepois from "@/assets/results/sidharta-depois.jpg.asset.json";
import drSidharta from "@/assets/results/dr-sidharta.jpg.asset.json";
import drSidhartaFoto from "@/assets/team/dr-sidharta.jpg.asset.json";
import draGabrielaFoto from "@/assets/team/dra-gabriela.jpg.asset.json";
import casoPintas from "@/assets/cases/pintas.jpg";
import casoAcne from "@/assets/cases/acne.jpg";
import casoDermatite from "@/assets/cases/dermatite.jpg";
import casoMelasma from "@/assets/cases/melasma.jpg";
import casoUnhas from "@/assets/cases/unhas.jpg";
import casoTricoscopia from "@/assets/cases/tricoscopia.jpg";
import casoCouroCabeludo from "@/assets/cases/couro-cabeludo.jpg";
import casoTransplanteAsset from "@/assets/cases/transplante-cirurgia.jpg.asset.json";
const casoTransplante = casoTransplanteAsset.url;
import capilarDestaqueAsset from "@/assets/cases/capilar-destaque.jpg.asset.json";
import casoToxina from "@/assets/cases/toxina.jpg";
import casoPlanoEstetico from "@/assets/cases/plano-estetico.jpg";
import casoLaser from "@/assets/cases/laser.jpg";
import casoPeeling from "@/assets/cases/peeling.jpg";
import { Link } from "@tanstack/react-router";

import { useLeadDialog } from "@/components/lead-dialog";
import { AREA_CONTENT, CATEGORIES, CLINIC, MEDICAL_DISCLAIMER, type ProcedureCategory } from "@/content/site";
import { CARD_TITLE_TO_SLUG, TREATMENTS, treatmentsByCategory } from "@/content/tratamentos";
import { useSiteSettings } from "@/lib/settings";


const U = (id: string, w: number, extra = "") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=86${extra}`;

const IMG = {
  hero: heroAsset.url,
  story: storyAsset.url,
  dermatoscopy: medDermatoscopy,
  consultation: drSidharta.url,
  doctor1: drSidhartaFoto.url,
  doctor2: draGabrielaFoto.url,
  after: resultDepois.url,
  before: resultAntes.url,
  map: U("1524661135-423995f22d0b", 1600),
} as const;

const NAV = [
  { href: "#especialistas", label: "Dermatologistas" },
  { href: "#especialidades", label: "Áreas médicas" },
  { href: "#resultados", label: "Evolução clínica" },
  { href: "#localizacao", label: "Localização" },
  { href: "/blog", label: "Blog" },
];

const STORY = [
  {
    small: "01 · Consulta",
    title: "Escutar antes de concluir.",
    text: "Queixas, histórico, rotina, medicamentos e evolução dos sintomas ajudam a orientar uma avaliação dermatológica responsável.",
  },
  {
    small: "02 · Exame dermatológico",
    title: "Examinar para entender.",
    text: "A inspeção da pele e, quando indicada, a dermatoscopia ajudam o médico a avaliar lesões, manchas, pintas e outras alterações.",
  },
  {
    small: "03 · Conduta e acompanhamento",
    title: "Tratar com critério.",
    text: "O plano de cuidado pode envolver orientações, tratamento clínico, investigação complementar e acompanhamento da evolução.",
  },
];

type AreaCard = {
  img: string;
  alt: string;
  small: string;
  title: string;
  text: string;
  size?: string;
};

const AREA_CARDS: Record<ProcedureCategory, AreaCard[]> = {
  clinica: [
    {
      img: casoPintas,
      alt: "Exame dermatoscópico de lesão pigmentada na pele",
      small: "Dermatologia clínica · exame",
      title: "Avaliação de pintas e lesões",
      text: "Dermatoscopia e acompanhamento de lesões pigmentadas para rastreamento precoce, conforme avaliação médica.",
      size: " wide tall",
    },
    {
      img: casoAcne,
      alt: "Caso clínico de acne na face com lesões inflamatórias",
      small: "Dermatologia clínica · caso",
      title: "Acne",
      text: "Avaliação das diferentes formas de acne, histórico, inflamação, cicatrizes e definição de conduta individualizada.",
      size: " tall",
    },
    {
      img: casoDermatite,
      alt: "Caso clínico de dermatite na pele do braço",
      small: "Dermatologia clínica · caso",
      title: "Dermatites",
      text: "Investigação de sintomas, gatilhos e formas de dermatite com foco em controle clínico e qualidade de vida.",
    },
    {
      img: casoMelasma,
      alt: "Caso clínico de melasma com manchas castanhas na face",
      small: "Dermatologia clínica · caso",
      title: "Melasma e rosácea",
      text: "Diagnóstico, avaliação de fatores associados, orientações e acompanhamento individual de condições crônicas da pele.",
      size: " wide",
    },
    {
      img: casoUnhas,
      alt: "Caso clínico de alteração ungueal nas unhas das mãos",
      small: "Dermatologia clínica · caso",
      title: "Alterações nas unhas",
      text: "Avaliação de alterações ungueais de origem infecciosa, inflamatória ou sistêmica.",
    },
  ],
  capilar: [
    {
      img: casoTricoscopia,
      alt: "Tricoscopia: exame do couro cabeludo com dermatoscópio",
      small: "Dermatologia capilar · investigação",
      title: "Queda de cabelo",
      text: "Investigação das causas com tricoscopia, histórico clínico, exame do couro cabeludo e elaboração de plano terapêutico individual.",
      size: " wide tall",
    },
    {
      img: casoCouroCabeludo,
      alt: "Caso clínico de rarefação capilar no couro cabeludo",
      small: "Dermatologia capilar · caso",
      title: "Doenças do couro cabeludo",
      text: "Avaliação de condições como seborreia, psoríase e alopecias, com diagnóstico e acompanhamento dermatológico.",
      size: " tall",
    },
    {
      img: casoTransplante,
      alt: "Dr. Sidharta realizando procedimento de transplante capilar em centro cirúrgico",
      small: "Dermatologia capilar · cirurgia",
      title: "Transplante capilar",
      text: "Avaliação de indicação, planejamento cirúrgico individualizado e acompanhamento médico em todas as etapas do procedimento.",
      size: " wide",
    },
  ],
  estetica: [
    {
      img: casoToxina,
      alt: "Preparo médico de injetáveis estéticos em ambiente clínico",
      small: "Dermatologia estética · injetáveis",
      title: "Toxina botulínica",
      text: "Suavização de linhas de expressão com indicação médica, técnica precisa e resultado natural, sempre após avaliação individual.",
      size: " wide tall",
    },
    {
      img: casoPlanoEstetico,
      alt: "Médica apresentando plano de tratamento facial à paciente",
      small: "Dermatologia estética · planejamento",
      title: "Preenchimento e bioestimuladores",
      text: "Reposição de volume e estímulo de colágeno com planejamento facial individual, respeitando proporções e naturalidade.",
      size: " tall",
    },
    {
      img: casoPeeling,
      alt: "Produtos de skincare médico e peelings utilizados na clínica",
      small: "Dermatologia estética · pele",
      title: "Peelings e skincare médico",
      text: "Renovação da pele, uniformização do tom e rotina de cuidados prescrita conforme o tipo de pele e o objetivo clínico.",
    },
    {
      img: casoLaser,
      alt: "Equipamento de laser dermatológico na sala de procedimentos",
      small: "Dermatologia estética · tecnologia",
      title: "Laser e tecnologias",
      text: "Tecnologias para qualidade de pele, manchas e cicatrizes, com indicação criteriosa e parâmetros individualizados.",
      size: " wide",
    },
  ],
};

export const FAQ_ITEMS = [
  {
    q: "Preciso passar por avaliação antes de realizar um procedimento?",
    a: "Sim. A indicação deve partir de avaliação médica individual para que o profissional entenda seu histórico, características da pele, objetivos e possíveis contraindicações.",
  },
  {
    q: "Como faço para agendar?",
    a: "O agendamento pode ser iniciado pelo WhatsApp da clínica. A equipe confirma o profissional, data e horário disponíveis.",
  },
  {
    q: "A clínica atende por convênio?",
    a: "Informação a ser confirmada pela SG Dermatologia antes da publicação.",
  },
  {
    q: "Posso realizar o procedimento no mesmo dia?",
    a: "Depende da avaliação, indicação médica, disponibilidade e características do procedimento. A equipe poderá orientar durante o agendamento.",
  },
  {
    q: "Onde fica a SG Dermatologia?",
    a: `${CLINIC.address.full}.`,
  },
];

const REDUCED = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useReveal(key?: unknown) {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".proto .reveal:not(.visible)"),
    );
    if (REDUCED()) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    // stagger siblings that share a parent (Apple-like sequential entrance)
    const seen = new Map<Element, number>();
    els.forEach((el) => {
      if (el.style.transitionDelay) return;
      const parent = el.parentElement;
      if (!parent) return;
      const i = seen.get(parent) ?? 0;
      seen.set(parent, i + 1);
      if (i > 0) el.style.setProperty("--rd", `${Math.min(i * 90, 540)}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}




export function ProtoPage() {
  const { open } = useLeadDialog();
  const { contact, hours, institutional } = useSiteSettings();

  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [heroY, setHeroY] = useState(0);
  const [storyScale, setStoryScale] = useState(1.12);
  const [storyShift, setStoryShift] = useState(-9);
  const [area, setArea] = useState<ProcedureCategory>("capilar");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [ba, setBa] = useState(50);

  const storyRef = useRef<HTMLDivElement>(null);

  useReveal(area);

  useEffect(() => {
    const reduced = REDUCED();
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      if (reduced) return;
      setHeroY(Math.min(window.scrollY * 0.16, 120));

      const el = storyRef.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const total = el.offsetHeight - vh;
        const passed = Math.min(Math.max(-r.top, 0), total);
        const p = total > 0 ? passed / total : 0;
        setStoryIdx(Math.min(STORY.length - 1, Math.floor(p * STORY.length)));
        setStoryScale(1.12 + p * 0.08);
        setStoryShift((p - 0.5) * 18);
      }

      // parallax: images drift slowly inside their frame while in view
      document.querySelectorAll<HTMLElement>(".proto [data-plx]").forEach((img) => {
        const host = img.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const strength = Number(img.dataset["plx"]) || 34;
        const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
        img.style.transform = `scale(1.14) translateY(${(p - 0.5) * strength}px)`;
      });

      // scroll-linked zoom for full-bleed media (Apple product-page feel)
      document.querySelectorAll<HTMLElement>(".proto [data-zoom]").forEach((img) => {
        const host = img.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
        const amt = Number(img.dataset["zoom"]) || 0.12;
        img.style.transform = `scale(${1.02 + p * amt}) translateY(${(p - 0.5) * -18}px)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);


  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const content = AREA_CONTENT[area];

  return (
    <div className="proto">
      <div className="page-progress">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="nav-shell">
        <nav className="nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio">
            <span className="brand-mark">SG</span>
            <span className="brand-text">SG Dermatologia</span>
          </a>
          <div className="nav-links">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button className="nav-cta" onClick={() => open({ source: "header" })}>
              Agendar consulta <span>↗</span>
            </button>
            <button
              className="menu-btn"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>
      </div>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
            {n.label}
          </a>
        ))}
        <a
          href="#agendar"
          onClick={() => {
            setMenuOpen(false);
            open({ source: "menu_mobile" });
          }}
        >
          Agendar
        </a>
        <small>SG Dermatologia · Manaus, Amazonas</small>
      </div>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-media" style={{ transform: `translate3d(0,${heroY}px,0)` }}>
            <img
              src={IMG.hero}
              alt="Dermatologista examinando a pele do rosto de uma paciente ao lado de outra médica"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-content">
            <div>
              {/* O H1 leva a busca principal ("dermatologista em Manaus") sem mudar o visual:
                  o sobretítulo fica dentro do H1, com o estilo de antes. */}
              <h1 className="hero-h1">
                <span className="eyebrow">Dermatologista em Manaus</span>{" "}
                <span className="hero-h1-title">Dermatologia que vai muito além da pele e do cabelo.</span>
              </h1>
            </div>
            <div className="hero-side">
              <p>
                Consulta, investigação, tratamentos clínicos, estéticos e cirúrgicos, unindo
                ciência e tecnologia em cada etapa.
              </p>
              <div className="hero-actions">
                <button
                  className="pill-btn pill-light"
                  onClick={() => open({ source: "hero_primary" })}
                >
                  Agendar consulta dermatológica
                </button>
                <a className="pill-btn pill-glass" href="#especialidades">
                  Conhecer as áreas de atendimento
                </a>
              </div>
            </div>
          </div>
          <div className="hero-meta">Cristal Office Tower · Manaus</div>
        </section>

        <section className="cap-feature" id="capilar">
          <div className="cap-feature-media reveal">
            <img
              src={capilarDestaqueAsset.url}
              alt="Dermatologista examinando o couro cabeludo de um paciente com dermatoscópio"
              data-plx
            />
          </div>
          <div className="cap-feature-copy reveal" style={{ transitionDelay: "0.12s" }}>
            <div className="overline">Destaque · Dermatologia capilar</div>
            <h2>Da investigação da queda ao tratamento e transplante capilar.</h2>
            <p>
              Na SG Dermatologia, cada tratamento começa com um diagnóstico preciso. Avaliamos
              a saúde do couro cabeludo e dos fios por meio de consulta especializada e
              tricoscopia, identificando as causas da queda para definir uma estratégia
              individualizada.
            </p>
            <p>
              Tratamentos clínicos, terapias capilares e transplante capilar fazem parte de um
              cuidado completo, sempre com indicação médica, tecnologia e planejamento.
            </p>
            <ul className="cap-feature-list">
              <li>Tricoscopia e avaliação detalhada do couro cabeludo</li>
              <li>Investigação das causas da queda de cabelo</li>
              <li>Tratamentos clínicos e terapias capilares</li>
              <li>Transplante capilar com planejamento individualizado</li>
              <li>Acompanhamento médico em todas as etapas</li>
            </ul>
            <div className="cap-feature-actions">
              <button className="pill-btn" onClick={() => open({ source: "capilar_feature" })}>
                <b>Avaliar meu caso capilar</b>
                <i>→</i>
              </button>
              <a className="pill-btn pill-outline" href="#especialidades">
                <b>Ver área capilar</b>
              </a>
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="intro-inner reveal">
            <div className="kicker">SG Dermatologia</div>
            <h2>
              Antes de tratar, <span>é preciso compreender.</span>
            </h2>
            <p>
              A consulta dermatológica parte da história clínica, dos sintomas e do exame da
              pele, cabelos e unhas. A partir dessa avaliação, o médico orienta investigação,
              diagnóstico, tratamento e acompanhamento quando necessário.
            </p>
          </div>
        </section>

        <section className="story" aria-label="Princípios da SG Dermatologia">
          <div className="story-sticky" ref={storyRef}>
            <div className="story-frame">
              <div className="story-bg">
                <img
                  src={IMG.story}
                  alt="Consulta médica entre dermatologista e paciente"
                  style={{ transform: `scale(${storyScale}) translateY(${storyShift}px)` }}
                />
              </div>
              <div className="story-copy">
                {STORY.map((s, i) => (
                  <div key={s.title} className={`story-step${i === storyIdx ? " active" : ""}`}>
                    <div>
                      <small>{s.small}</small>
                      <h2>{s.title}</h2>
                      <p>{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="especialistas">
          <div className="section-inner">
            <div className="section-head reveal">
              <div>
                <div className="overline">Dermatologistas</div>
                <h2>Conheça os médicos que acompanham seu cuidado.</h2>
              </div>
              <p>
                Formação, CRM, RQE, áreas de atuação e forma de conduzir a consulta. O
                protagonismo está na relação médico-paciente e na competência clínica.
              </p>
            </div>

            <div className="doctors-grid">
              {[
                {
                  img: IMG.doctor1,
                  alt: "Dr. Sidharta Gadelha — dermatologista",
                  overline: "Coordenador de Tricologia · FMT-HVD",
                  name: (
                    <>
                      Dr. Sidharta
                      <br />
                      Gadelha
                    </>
                  ),
                  role: "Dermatologista · CRM-AM 9328 · RQE 5425",
                  bio: "Atuação em dermatologia clínica, tricologia e transplante capilar, com conduta baseada em diagnóstico, exame clínico e acompanhamento.",
                  creds: [
                    "Médico formado pela Universidade Médica Estatal de Kursk, Rússia",
                    "Revalidado pela Universidade Federal de Brasília (UnB)",
                    "Residência médica em Dermatologia pela Fundação de Medicina Tropical Doutor Heitor Vieira Dourado (FMT-HVD)",
                    "Fellowship em Tricologia pela Universidade de Miami, nos EUA",
                    "Fellowship em Transplante Capilar em Istambul, na Turquia",
                    "Coordenador do ambulatório de Tricologia da Residência médica de Dermatologia na FMT-HVD",
                  ],
                  tags: ["Dermatologia clínica", "Tricologia", "Dermatologia capilar", "Transplante capilar"],
                  instagram: {
                    handle: "@dr.sidharta_gadelha",
                    profile: "https://www.instagram.com/dr.sidharta_gadelha/",
                    embed: "https://www.instagram.com/dr.sidharta_gadelha/embed",
                  },
                  source: "profissional_1",
                  slug: "dr-sidharta-gadelha",
                  cta: "Agendar com este especialista",
                },
                {
                  img: IMG.doctor2,
                  alt: "Dra. Gabriela Dutra — dermatologista",
                  overline: "Coord. Dermatologia · Hospital Delphina",
                  name: (
                    <>
                      Dra. Gabriela
                      <br />
                      Dutra
                    </>
                  ),
                  role: "Dermatologista · RQE 5026 · Preceptora FMT · SBD",
                  bio: "Atuação em dermatologia clínica e estética, com dedicação à formação médica e ao acompanhamento individualizado.",
                  creds: [
                    "Coordenadora de Dermatologia do Hospital Delphina",
                    "Preceptora na FMT · SBD",
                  ],
                  tags: ["Dermatologia clínica", "Dermatologia estética", "Dermatoscopia", "Docência médica"],
                  instagram: {
                    handle: "@gabrieladutradermato",
                    profile: "https://www.instagram.com/gabrieladutradermato/",
                    embed: "https://www.instagram.com/gabrieladutradermato/embed",
                  },
                  source: "profissional_2",
                  slug: "dra-gabriela-dutra",
                  cta: "Agendar com esta especialista",
                },
              ].map((d, i) => (
                <article className="doctor-eq reveal" key={d.source} style={{ transitionDelay: `${i * 0.12}s` }}>
                  <div className="doctor-eq-photo">
                    <img src={d.img} alt={d.alt} loading="lazy" decoding="async" data-plx />
                  </div>
                  <div className="doctor-eq-info">
                    <div className="doctor-number">{d.overline}</div>
                    <div>
                      <h3>
                        <a href={`/dermatologistas/${d.slug}`}>{d.name}</a>
                      </h3>
                      <div className="doctor-role">{d.role}</div>
                      <p className="doctor-bio">{d.bio}</p>
                      <ul className="doctor-creds">
                        {d.creds.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <div className="doctor-tags">
                        {d.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                       <div className="instagram-preview reveal">
                         <div className="instagram-preview-head">
                           <div>
                             <small>Últimos posts</small>
                             <strong>{d.instagram.handle}</strong>
                           </div>
                           <a
                             href={d.instagram.profile}
                             target="_blank"
                             rel="noopener noreferrer"
                             aria-label={`Seguir ${d.instagram.handle} no Instagram`}
                           >
                             Seguir no Instagram ↗
                           </a>
                         </div>
                         <div className="instagram-embed-crop">
                           <iframe
                             src={d.instagram.embed}
                             title={`Três posts mais recentes de ${d.instagram.handle}`}
                             loading="lazy"
                             scrolling="no"
                             allow="encrypted-media"
                           />
                         </div>
                       </div>
                    </div>
                    <button className="doctor-link" onClick={() => open({ source: d.source })}>
                      <b>{d.cta}</b>
                      <i>→</i>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section treatments" id="especialidades">
          <div className="section-inner">
            <div className="section-head reveal clinical-head">
              <div>
                <div className="overline">Áreas de atendimento</div>
                <h2>Dermatologia voltada primeiro para saúde, diagnóstico e acompanhamento.</h2>
              </div>
              <p>{content.text}</p>
            </div>

            <div className="treatment-nav reveal" aria-label="Selecionar área da dermatologia">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  className={area === c.id ? "active" : undefined}
                  onClick={() => setArea(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="clinical-note reveal">
              <span className="clinical-note-dot" />
              <p>
                <b>{content.label}:</b> {content.headline.replace("\n", " ")} A indicação é
                sempre definida em consulta, após avaliação médica individual.
              </p>
            </div>

            <div className="treatment-grid">
              {AREA_CARDS[area].map((c, i) => (
                <article
                  key={`${area}-${c.title}`}
                  className={`treatment-card reveal${c.size ?? ""}`}
                  style={{ transitionDelay: `${Math.min(i, 5) * 90}ms` }}
                >
                  <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
                  <div className="treatment-copy">
                    <small>{c.small}</small>
                    <h3>
                      {CARD_TITLE_TO_SLUG[c.title] ? (
                        <a href={`/tratamentos/${CARD_TITLE_TO_SLUG[c.title]}`}>{c.title}</a>
                      ) : (
                        c.title
                      )}
                    </h3>
                    <p>{c.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <nav className="treatment-index reveal" aria-label="Todos os tratamentos">
              {CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <strong>{cat.label}</strong>
                  <ul>
                    {treatmentsByCategory(cat.id).map((t) => (
                      <li key={t.slug}>
                        <a href={`/tratamentos/${t.slug}`}>{t.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <a className="treatment-index-all" href="/tratamentos">
                Ver todos os {TREATMENTS.length} tratamentos →
              </a>
            </nav>
          </div>
        </section>

        <section className="clinical-feature" id="dermatoscopia">
          <div className="clinical-feature-media reveal">
            <img
              src={IMG.dermatoscopy}
              alt="Dermatologista examinando uma lesão cutânea com instrumento óptico"
            />
          </div>
          <div className="clinical-feature-copy reveal">
            <div className="overline">Avaliação de pintas e lesões</div>
            <h2>Um olhar clínico atento faz diferença.</h2>
            <p>
              A dermatoscopia complementa o exame dermatológico e auxilia na avaliação de
              pintas e outras lesões da pele. A necessidade e a periodicidade do
              acompanhamento são definidas individualmente pelo médico.
            </p>
            <div className="clinical-facts">
              <span>Exame dermatológico</span>
              <span>Dermatoscopia</span>
              <span>Acompanhamento</span>
            </div>
            <button
              className="pill-btn clinical-cta"
              onClick={() => open({ source: "dermatoscopia" })}
            >
              Agendar consulta →
            </button>
          </div>
        </section>

        <section className="consultation-strip">
          <div className="consultation-media reveal">
            <img
              src={IMG.consultation}
              alt="Dr. Sidharta Gadelha, dermatologista da SG Dermatologia"
            />
          </div>
          <div className="consultation-copy reveal">
            <div className="overline">Consulta dermatológica</div>
            <h2>A consulta orienta todo o cuidado.</h2>
            <p>
              Mais do que escolher um procedimento, o objetivo é compreender a queixa,
              examinar a pele e definir a conduta adequada a cada paciente.
            </p>
            <ul>
              <li>História clínica e sintomas</li>
              <li>Exame da pele, cabelos e unhas</li>
              <li>Hipóteses diagnósticas e orientações</li>
              <li>Plano de tratamento e retorno quando indicado</li>
            </ul>
          </div>
        </section>


        <section className="section results" id="resultados">
          <div className="section-inner">
            <div className="section-head reveal">
              <div>
                <div className="overline">Antes e depois</div>
                <h2>Meu antes e depois após o transplante capilar.</h2>
                <p>
                  Registro pessoal do Dr. Sidharta Gadelha, do planejamento cirúrgico ao
                  resultado, compartilhado como parte do acompanhamento médico em tricologia.
                </p>
              </div>
            </div>

            <div className="result-showcase reveal">
              <div className="before-after" style={{ ["--pos" as string]: `${ba}%` }}>
                <div className="img-after">
                  <img src={IMG.after} loading="lazy" alt="Dr. Sidharta Gadelha após o transplante capilar" />
                </div>
                <div className="img-before">
                  <img
                    src={IMG.before}
                    alt="Dr. Sidharta Gadelha antes do transplante capilar, com o couro cabeludo marcado para o planejamento cirúrgico"
                  />
                </div>
                <span className="ba-label before">Antes</span>
                <span className="ba-label after">Depois</span>
                <div className="ba-line" />
                <input
                  aria-label="Comparar antes e depois"
                  type="range"
                  min={0}
                  max={100}
                  value={ba}
                  onChange={(e) => setBa(Number(e.target.value))}
                />
              </div>
              <div className="result-info">
                <div>
                  <div className="overline">Transplante capilar · Dr. Sidharta Gadelha</div>
                  <h3>Eu mais do que ninguém entendo a sua dor.</h3>
                  <p>
                    Foi através do transplante capilar que resgatei minha autoestima e decidi
                    que meu propósito de vida seria transformar a vida das pessoas através da
                    restauração capilar.
                  </p>
                  <p style={{ fontSize: 13 }}>
                    O registro é individual: diagnóstico, causa da queda, tempo de tratamento
                    e conduta variam de pessoa para pessoa. Nenhum resultado deve ser
                    interpretado como promessa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section testimonials" id="depoimentos">
          <div className="section-inner">
            <div className="section-head reveal">
              <div>
                <div className="overline">Depoimentos</div>
                <h2>Experiências contadas por quem já passou pela SG.</h2>
              </div>
              <p>
                Relatos curtos, naturais e sóbrios, sem promessas de resultado, publicados
                somente após autorização.
              </p>
            </div>

            <div className="quote-rail reveal">
              {[
                {
                  i: "AM",
                  t: "“O que mais me marcou foi a atenção durante a consulta e a clareza para explicar cada etapa do cuidado.”",
                },
                {
                  i: "LS",
                  t: "“Me senti ouvida desde o primeiro contato. A consulta foi tranquila e todo o plano foi explicado com calma.”",
                },
                {
                  i: "RC",
                  t: "“Gostei principalmente do acompanhamento e do cuidado em ajustar as orientações à minha rotina.”",
                },
              ].map((q) => (
                <article key={q.i} className="quote-card reveal">
                  <div className="stars">★★★★★</div>
                  <blockquote>{q.t}</blockquote>
                  <div className="quote-person">
                    <div className="avatar">{q.i}</div>
                    <div>Paciente · depoimento ilustrativo</div>
                  </div>
                </article>
              ))}
            </div>
            <div className="review-note">
              * Textos demonstrativos. Substituir por depoimentos reais com autorização
              antes da publicação.
            </div>
          </div>
        </section>

        <section className="section journey" id="como-funciona">
          <div className="section-inner">
            <div className="section-head reveal">
              <div>
                <div className="overline">Como funciona</div>
                <h2>Do primeiro contato ao plano de cuidado.</h2>
              </div>
              <p>
                Uma jornada simples ajuda o paciente a entender o próximo passo e reduz a
                ansiedade antes da consulta.
              </p>
            </div>
            <div className="journey-grid">
              {[
                { n: "01", t: "Entre em contato", p: "Fale com a equipe da clínica pelo WhatsApp." },
                { n: "02", t: "Conte o motivo da consulta", p: "A equipe faz uma primeira identificação da sua necessidade." },
                { n: "03", t: "Agende seu horário", p: "Escolha a data conforme a disponibilidade da clínica." },
                { n: "04", t: "Passe pela avaliação dermatológica", p: "Consulta com história clínica e exame da pele, cabelos e unhas." },
                { n: "05", t: "Receba orientação e plano de cuidado", p: "Condutas, orientações e acompanhamento quando indicado." },
              ].map((s) => (
                <article key={s.n} className="journey-card reveal">
                  <div className="num">{s.n}</div>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.p}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="section-inner faq-wrap">
            <div className="faq-side">
              <div className="overline">Perguntas frequentes</div>
              <h2>Dúvidas antes da sua consulta?</h2>
            </div>
            <div className="faq-list">
              {FAQ_ITEMS.filter((f) => !/a ser confirmada|pendente/i.test(f.a)).map((f, i) => (
                <div key={f.q} className={`faq-item reveal${faqOpen === i ? " open" : ""}`}>
                  <button
                    className="faq-q"
                    aria-expanded={faqOpen === i}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span>+</span>
                  </button>
                  <div className="faq-a">
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="location" id="localizacao">
          <div className="location-card reveal">
            <div className="location-info">
              <div>
                <div className="overline">Localização</div>
                <h2>No coração de Manaus.</h2>
                <p className="address">
                  Cristal Office Tower
                  <br />
                  {CLINIC.address.street}
                  <br />
                  Sala 909 · Manaus — AM
                </p>
              </div>
              <div>
                <p>
                  {hours.weekdays}
                  <br />
                  {hours.saturday}
                </p>
                <a
                  className="pill-btn"
                  style={{ background: "var(--ink)", color: "white", width: "max-content" }}
                  href="https://www.google.com/maps/search/?api=1&query=Cristal+Office+Tower+Manaus"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Traçar rota ↗
                </a>
              </div>
            </div>
            <div className="location-map">
              <iframe
                title="Mapa da Cristal Office Tower, Manaus"
                src="https://www.google.com/maps?q=Cristal+Office+Tower,+Av.+Jornalista+Humberto+Calderaro,+455,+Manaus,+AM&z=16&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="final-cta" id="agendar">
          <div className="final-cta-inner reveal">
            <div className="overline">Sua próxima consulta</div>
            <h2>Sua pele merece um cuidado atento e individualizado.</h2>
            <p>
              Converse com a equipe da SG Dermatologia e agende sua consulta.
            </p>
            <button
              className="pill-btn"
              style={{ background: "var(--ink)", color: "white", padding: "17px 24px" }}
              onClick={() => open({ source: "cta_final" })}
            >
              Agendar pelo WhatsApp ↗
            </button>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-brand">SG Dermatologia</div>
              <p className="footer-note">{MEDICAL_DISCLAIMER}</p>
            </div>
            <div className="footer-links">
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
              <a href="#faq">Perguntas frequentes</a>
              <a href="/tratamentos">Tratamentos</a>
              <a href="/dermatologistas">Dermatologistas</a>
              <a
                href={
                  contact.instagram.startsWith("http")
                    ? contact.instagram
                    : `https://instagram.com/${contact.instagram.replace(/^@/, "")}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <Link to="/privacidade">Política de Privacidade</Link>
              <Link to="/cookies">Cookies</Link>
              <Link to="/termos">Termos de Uso</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SG Dermatologia. Todos os direitos reservados.</span>
            <span>
              {institutional.legal_name} · CNPJ {institutional.cnpj}
            </span>
          </div>
        </div>
      </footer>

      <button
        className="floating-wa"
        aria-label="Agendar pelo WhatsApp"
        onClick={() => open({ source: "mobile_sticky" })}
      >
        WA
      </button>
    </div>
  );
}
