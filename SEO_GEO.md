# SEO e GEO — SG Dermatologia

O que o site faz para aparecer no Google, no Bing e em assistentes de IA (ChatGPT, Perplexity, Gemini, Claude, AI Overviews).

## Estrutura

| Endereço | O que é |
|---|---|
| `/` | Home com schema `MedicalClinic`, médicos (`IndividualPhysician`), `WebSite` e `FAQPage` |
| `/tratamentos` | Índice dos tratamentos por área |
| `/tratamentos/<slug>` | Uma página por tratamento (13), com resposta direta, FAQ, médicos e endereço |
| `/dermatologistas` | Lista dos médicos |
| `/dermatologistas/<slug>` | Página de cada médico com CRM, RQE, formação e tratamentos |
| `/blog` e `/blog/<slug>` | Artigos do Dex (ver `DEX_BLOG.md`) |
| `/llms.txt` | Resumo da clínica para IAs ([llmstxt.org](https://llmstxt.org)), com os artigos do blog |
| `/llms-full.txt` | Todo o conteúdo de tratamentos, médicos e FAQ em texto |
| `/sitemap.xml` | Páginas fixas + tratamentos + médicos + artigos |
| `/robots.txt` | Libera buscadores e robôs de IA, bloqueia `/auth` e `/admin` |

## Onde editar

- Tratamentos: `src/content/tratamentos.ts` (texto, título SEO, descrição, FAQ, médicos)
- Médicos: `src/content/medicos.ts` (CRM e RQE vêm de `PROFESSIONALS` em `src/content/site.ts`)
- Telefone, WhatsApp, Instagram e horário: painel admin (`site_settings`). A rota raiz carrega esses
  valores e eles aparecem no schema, no `llms.txt` e nos rodapés; `src/lib/settings-defaults.ts` só
  vale quando o banco não responde.
- Meta tags e schema: `src/lib/seo.ts`
- llms.txt: `src/lib/llms.ts`
- Ao alterar o conteúdo fixo, atualize `CONTENT_UPDATED` em `src/routes/sitemap[.]xml.ts`.

## Pendências da clínica (dados que não podem ser inventados)

- [ ] Horário de **abertura** (o site só diz "até 18h" e "até 12h") → libera `openingHoursSpecification` no schema
- [ ] CEP do Cristal Office Tower → `postalCode` no schema
- [ ] CRM da Dra. Gabriela Dutra
- [ ] Convênios e formas de pagamento (pergunta do FAQ escondida até confirmar)
- [ ] Datas e DPO nas páginas de Privacidade e Cookies (`[A DEFINIR]`)
- [ ] Revisão médica dos textos de `src/content/tratamentos.ts`
- [ ] **Ampliar as páginas curtas.** Dez páginas têm entre 130 e 180 palavras e nenhuma pergunta
      própria (só as genéricas de consulta e agendamento, que ficam fora do `FAQPage`): doenças do
      couro cabeludo, acne, melasma, rosácea, dermatites, unhas, toxina botulínica, preenchimento e
      bioestimuladores, peelings, laser. Para cada uma, a clínica precisa fornecer ou aprovar: quando
      procurar o dermatologista, como é a avaliação e o acompanhamento, cuidados antes e depois
      (procedimentos) e 2 a 4 perguntas reais de pacientes. Páginas "serviço + cidade" com pouco texto
      próprio podem ser tratadas como conteúdo fraco pelo Google.

## Fora do site (maior impacto em GEO)

- [ ] Perfil da Empresa no Google com o mesmo nome, endereço e telefone do site; pedir avaliações
- [ ] Perfis no Doctoralia (Dr. Sidharta e Dra. Gabriela) com link para o site
- [ ] Esclarecer a relação com a Athoderma, que aparece no Doctoralia na mesma sala 909
- [ ] Google Search Console e Bing Webmaster Tools: enviar `https://www.sgdermatologia.com.br/sitemap.xml`
- [ ] Links do blog: usar sempre `/blog` (sem barra no fim). `/blog/` redireciona para `/blog`
- [ ] Publicar artigos pelo Dex (a página do blog é indexável e já está no sitemap, mesmo vazia)

## Datas do blog

As datas dos artigos do Dex são exibidas no passado, a pedido do cliente (`src/lib/blog-dates.ts`): o 1º artigo em 05/10/2026 e cada um dos seguintes 7 dias depois, até alcançar a data real. Vale para página, listagem, schema, meta tags, sitemap e llms.txt. Para voltar às datas reais, mude `BACKDATE_ENABLED` para `false`.
