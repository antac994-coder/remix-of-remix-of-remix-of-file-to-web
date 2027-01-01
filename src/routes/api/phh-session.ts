import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/phh-session")({
  server: {
    handlers: {
      // Asked before a registration, so nobody creates an account that cannot be used yet.
      POST: async ({ request }) => {
        const { isPlayerMigrationReady, isSiteOwnerEmail } = await import("@/lib/phh-identity.server");
        const headers = { "Cache-Control": "private, no-store" };
        if (request.headers.get("origin") !== new URL(request.url).origin) {
          return Response.json({ code: "not_allowed" }, { headers, status: 403 });
        }
        const body: unknown = await request.json().catch(() => null);
        const email = body && typeof body === "object" && "email" in body ? body.email : undefined;
        if (typeof email !== "string" || email.length > 254) {
          return Response.json({ code: "bad_request" }, { headers, status: 400 });
        }
        try {
          return Response.json({ open: isSiteOwnerEmail(email) || await isPlayerMigrationReady() }, { headers });
        } catch {
          console.error("[phh-session] registration check unavailable");
          return Response.json({ code: "unavailable" }, { headers, status: 503 });
        }
      },
      GET: async ({ request }) => {
        const { getPlayerSession, isPlayerMigrationReady, PlayerSessionError } = await import("@/lib/phh-identity.server");
        const headers = { "Cache-Control": "private, no-store" };
        if (request.headers.get("Sec-Fetch-Site") === "cross-site") {
          return Response.json({ code: "not_allowed" }, { headers, status: 403 });
        }
        try {
          const user = await getPlayerSession();
          const migrationReady = user !== null || await isPlayerMigrationReady();
          return Response.json({ user, migrationReady }, { headers });
        } catch (error) {
          if (error instanceof PlayerSessionError) {
            return Response.json({ code: error.code }, { headers, status: error.code === "migration_pending" ? 503 : 403 });
          }
          console.error("[phh-session] player session unavailable");
          return Response.json({ code: "unavailable" }, { headers, status: 503 });
        }
      },
    },
  },
});
