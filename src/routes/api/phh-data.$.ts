import { createFileRoute } from "@tanstack/react-router";

async function handle({ request }: { request: Request }) {
  const { handlePhhData } = await import("@/lib/phh-data.server");
  return handlePhhData(request);
}

export const Route = createFileRoute("/api/phh-data/$")({
  server: { handlers: { GET: handle, POST: handle, PATCH: handle, DELETE: handle } },
});
