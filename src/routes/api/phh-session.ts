import { createFileRoute } from '@tanstack/react-router'
import { createFileRoute } from "@tanstack/react-start";

export const Route = createFileRoute("/api/phh-session")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { readPlayerFromRequest, PlayerSessionError } = await import("@/lib/phh-identity.server");
        const headers = { "Cache-Control": "private, no-store" };
        if (request.headers.get("Sec-Fetch-Site") === "cross-site") {
          return Response.json({ code: "not_allowed" }, { headers, status: 403 });
        }
        try {
          return Response.json({ user: await readPlayerFromRequest(request) }, { headers });
        } catch (error) {
          if (error instanceof PlayerSessionError) {
            return Response.json({ code: error.code }, { headers, status: 403 });
          }
          if (error instanceof Error && error.message === "Missing SUPABASE_DB_URL") {
            return Response.json({ code: "unavailable" }, { headers, status: 503 });
          }
          console.error("[phh-session] player session unavailable");
          return Response.json({ code: "unavailable" }, { headers, status: 503 });
        }
      },
    },
  },
});
