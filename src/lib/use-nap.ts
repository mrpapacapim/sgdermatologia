import { useMatches } from "@tanstack/react-router";

import { napFrom, settingsFromMatches } from "@/lib/seo";

/**
 * Nome, endereço, telefone e horário com os valores do painel, carregados pela rota raiz
 * (os mesmos usados no schema da página). Sem a rota raiz, usa os valores padrão.
 */
export function useNap() {
  const matches = useMatches();
  return napFrom(settingsFromMatches(matches));
}
