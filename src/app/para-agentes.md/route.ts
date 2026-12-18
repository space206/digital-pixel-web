import { catalogoMarkdown } from "@/lib/markdown";
import { absoluta } from "@/lib/url";

export const dynamic = "force-static";

export function GET() {
  return new Response(catalogoMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${absoluta("/para-agentes")}>; rel="canonical"`,
    },
  });
}
