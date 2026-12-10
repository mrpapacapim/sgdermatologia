import { createFileRoute } from "@tanstack/react-router";

import { buildLlmsFullTxt, TEXT_HEADERS } from "@/lib/llms";
import { napFrom } from "@/lib/seo";
import { FALLBACK_SETTINGS, fetchSettings } from "@/lib/settings";

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: async () => {
        const settings = await fetchSettings().catch(() => FALLBACK_SETTINGS);
        return new Response(buildLlmsFullTxt(napFrom(settings)), { headers: TEXT_HEADERS });
      },
    },
  },
});
