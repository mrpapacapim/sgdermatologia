/**
 * Valores padrão das configurações administráveis (tabela `site_settings`).
 * Fica separado de `settings.ts` para poder ser usado no servidor (schema, llms.txt)
 * sem carregar o cliente do Supabase.
 */
import type { Procedure, Professional } from "@/content/site";

export type ContactSettings = {
  whatsapp_primary: string;
  whatsapp_primary_label: string;
  whatsapp_secondary: string;
  whatsapp_secondary_label: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  instagram: string;
};

export type HoursSettings = {
  weekdays: string;
  saturday: string;
  sunday: string;
};

export type InstitutionalSettings = {
  legal_name: string;
  cnpj: string;
  cnpj_note: string;
  clinic_crm: string;
  technical_director: string;
  technical_director_crm: string;
  technical_director_rqe: string;
};

export type SiteSettings = {
  contact: ContactSettings;
  hours: HoursSettings;
  institutional: InstitutionalSettings;
  procedures: Procedure[] | null;
  professionals: Professional[] | null;
};

export const FALLBACK_SETTINGS: SiteSettings = {
  procedures: null,
  professionals: null,
  contact: {
    whatsapp_primary: "+55 92 98477-4917",
    whatsapp_primary_label: "WhatsApp",
    whatsapp_secondary: "+55 92 98477-4917",
    whatsapp_secondary_label: "WhatsApp",
    phone_primary: "(92) 98477-4917",
    phone_secondary: "",
    email: "[E-MAIL INSTITUCIONAL - A CONFIRMAR]",
    instagram: "@sgdermatologia.mao",
  },
  hours: {
    weekdays: "Segunda a sexta-feira, até 18h",
    saturday: "Sábado, até 12h",
    sunday: "Domingo, fechado",
  },
  institutional: {
    legal_name: "MED CLIN SERVIÇOS MÉDICOS LTDA",
    cnpj: "41.999.823/0001-50",
    cnpj_note: "Dado pendente de confirmação administrativa",
    clinic_crm: "[REGISTRO DA CLÍNICA NO CRM - A INFORMAR]",
    technical_director: "[NOME DO DIRETOR TÉCNICO - A INFORMAR]",
    technical_director_crm: "[CRM DO DIRETOR TÉCNICO - A INFORMAR]",
    technical_director_rqe: "[RQE - A INFORMAR, QUANDO APLICÁVEL]",
  },
};

/** Converte um telefone brasileiro digitado em formato internacional wa.me. */
export function toWhatsAppNumber(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}
