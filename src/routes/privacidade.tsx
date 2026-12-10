import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";
import { CLINIC } from "@/content/site";

const TITLE = "Política de Privacidade | SG Dermatologia";
const DESCRIPTION =
  "Como a SG Dermatologia coleta, utiliza e protege os dados pessoais informados pelos visitantes do site e pacientes da clínica.";

export const Route = createFileRoute("/privacidade")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/privacidade", type: "article" }),
  component: () => (
    <LegalPage title="Política de Privacidade" updated="[DATA A DEFINIR]">
      <p>
        Esta política descreve como a {CLINIC.name} ({CLINIC.legalName}, CNPJ{" "}
        {CLINIC.cnpj} — dado pendente de confirmação administrativa) trata os dados
        pessoais informados por meio deste site.
      </p>

      <h2>Dados coletados</h2>
      <ul>
        <li>Nome completo e telefone/WhatsApp (obrigatórios no formulário de contato).</li>
        <li>E-mail, procedimento de interesse, profissional de preferência e período preferido para contato (opcionais).</li>
        <li>
          Dados técnicos de origem do acesso: página de origem, referência de navegação e
          parâmetros de campanha (UTMs).
        </li>
        <li>Registro do consentimento, com data e horário.</li>
      </ul>

      <h2>Finalidades</h2>
      <ul>
        <li>Retornar o contato solicitado e orientar o agendamento.</li>
        <li>Organizar o atendimento e o histórico de solicitações.</li>
        <li>Compreender a origem das solicitações para melhorar o site.</li>
      </ul>

      <h2>Base legal</h2>
      <p>
        O tratamento ocorre com base no consentimento do titular e no legítimo interesse
        para atendimento das solicitações recebidas, conforme a Lei nº 13.709/2018 (LGPD).
      </p>

      <h2>Compartilhamento</h2>
      <p>
        Os dados são utilizados internamente pela equipe da clínica e por provedores de
        infraestrutura e comunicação necessários ao atendimento (por exemplo, serviço de
        mensageria WhatsApp e hospedagem do site).
      </p>

      <h2>Retenção e segurança</h2>
      <p>
        Os dados são armazenados em ambiente com acesso restrito e mantidos pelo período
        necessário ao atendimento e ao cumprimento de obrigações legais.
        [PERÍODO DE RETENÇÃO A DEFINIR PELA CLÍNICA]
      </p>

      <h2>Direitos do titular</h2>
      <p>
        O titular pode solicitar confirmação de tratamento, acesso, correção,
        anonimização, portabilidade ou eliminação dos dados, bem como revogar o
        consentimento, escrevendo para [E-MAIL DO ENCARREGADO / DPO A DEFINIR].
      </p>

      <h2>Encarregado (DPO)</h2>
      <p>[NOME E CONTATO DO ENCARREGADO A DEFINIR PELA CLÍNICA]</p>
    </LegalPage>
  ),
});
