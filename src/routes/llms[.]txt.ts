import { createFileRoute } from "@tanstack/react-router";

import { fetchAllPostsDated } from "@/lib/dex.server";
import { buildLlmsTxt, TEXT_HEADERS } from "@/lib/llms";
import { napFrom } from "@/lib/seo";
import { FALLBACK_SETTINGS, fetchSettings } from "@/lib/settings";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        // Os artigos do blog entram quando o Dex responde; se falhar, o resumo sai sem eles.
        const [posts, settings] = await Promise.all([
          fetchAllPostsDated().catch((e) => {
            console.error(e);
            return [];
          }),
          fetchSettings().catch(() => FALLBACK_SETTINGS),
        ]);
        return new Response(buildLlmsTxt(posts, napFrom(settings)), { headers: TEXT_HEADERS });
      },
    },
  },
});
