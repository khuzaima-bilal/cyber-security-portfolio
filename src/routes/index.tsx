import { createFileRoute } from "@tanstack/react-router";
import portfolioHtml from "../site/index.html?raw";

// "/" serves the owner's finished portfolio HTML unchanged (src/site/index.html).
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        new Response(portfolioHtml, {
          headers: { "Content-Type": "text/html; charset=utf-8" },
        }),
    },
  },
  component: () => null,
});
