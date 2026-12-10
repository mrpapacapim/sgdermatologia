import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";

const TITLE = "Política de Cookies | SG Dermatologia";
const DESCRIPTION =
  "Quais cookies são utilizados no site da SG Dermatologia e como gerenciar suas preferências de navegação.";

export const Route = createFileRoute("/cookies")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/cookies", type: "article" }),
  component: () => (
    <LegalPage title="Política de Cookies" updated="[DATA A DEFINIR]">
      <p>
        Cookies e tecnologias semelhantes são utilizados para o funcionamento do site e,
        quando autorizado, para medição de audiência.
      </p>

      <h2>Categorias</h2>
      <ul>
        <li>
          <strong>Necessários:</strong> essenciais para a navegação e para registrar suas
          preferências de consentimento. Sempre ativos.
        </li>
        <li>
          <strong>Medição e desempenho:</strong> ajudam a entender como o site é
          utilizado. Ativados apenas com sua autorização.
        </li>
        <li>
          <strong>Marketing:</strong> utilizados para medir o resultado de campanhas.
          Ativados apenas com sua autorização.
        </li>
      </ul>

      <h2>Gerenciamento</h2>
      <p>
        No primeiro acesso é exibido um banner com as opções de aceitar todos os cookies,
        aceitar apenas os necessários ou configurar as categorias. A escolha fica
        registrada no seu navegador e pode ser alterada limpando os dados do site.
      </p>

      <h2>Ferramentas de medição</h2>
      <p>
        O site está preparado para Google Analytics 4 e Meta Pixel. Nenhuma ferramenta de
        medição está ativa até que os identificadores oficiais sejam informados pela
        clínica.
      </p>
    </LegalPage>
  ),
});
