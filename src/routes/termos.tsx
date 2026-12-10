import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";
import { CLINIC } from "@/content/site";

const TITLE = "Termos de Uso | SG Dermatologia";
const DESCRIPTION =
  "Condições de uso do site institucional da SG Dermatologia, clínica de dermatologia em Manaus.";

export const Route = createFileRoute("/termos")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/termos", type: "article" }),
  component: () => (
    <LegalPage title="Termos de Uso" updated="[DATA A DEFINIR]">
      <p>
        Este site é mantido pela {CLINIC.name} ({CLINIC.legalName}) e tem finalidade
        exclusivamente informativa e de contato.
      </p>

      <h2>Caráter informativo</h2>
      <p>
        O conteúdo publicado não constitui consulta, diagnóstico, prescrição ou indicação
        de tratamento. Toda conduta depende de avaliação médica individual e presencial.
      </p>

      <h2>Agendamentos</h2>
      <p>
        O envio do formulário representa uma solicitação de contato e não confirma
        agendamento. A confirmação de data e horário é realizada pela equipe da clínica.
      </p>

      <h2>Conteúdo em validação</h2>
      <p>
        Itens sinalizados como provisórios ou como placeholder aguardam confirmação da
        clínica e podem ser alterados sem aviso prévio.
      </p>

      <h2>Propriedade intelectual</h2>
      <p>
        Textos, imagens e identidade visual pertencem à clínica ou a seus licenciadores e
        não podem ser reproduzidos sem autorização.
      </p>

      <h2>Contato</h2>
      <p>
        Dúvidas sobre estes termos podem ser encaminhadas pelos canais de atendimento
        informados no site.
      </p>
    </LegalPage>
  ),
});
