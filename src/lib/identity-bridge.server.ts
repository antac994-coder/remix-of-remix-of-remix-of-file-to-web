// Keeps the Netlify Identity accounts usable when the site is hosted elsewhere (Vercel): there the
// SDK finds neither the sign-in cookie nor the `/.netlify/identity` address. Unused on Netlify.
import type { User } from "@netlify/identity";

const IDENTITY_PATH = "/.netlify/identity";

/** The Identity address to use from another host; null on Netlify, where the SDK does everything. */
export function remoteIdentityUrl(): string | null {
  if ("Netlify" in globalThis) return null;
  const origin =
    process.env["PHH_IDENTITY_ORIGIN"] || (process.env["VERCEL"] ? "https://phuhachhoaa.netlify.app" : "");
  return origin ? new URL(IDENTITY_PATH, origin).href : null;
}

/** Passes the browser's sign-in calls on to Identity; null when the request is not one of them. */
export async function forwardIdentity(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (!url.pathname.startsWith(`${IDENTITY_PATH}/`)) return null;
  const identity = remoteIdentityUrl();
  if (!identity) return null;
  const headers = new Headers();
  for (const name of ["authorization", "content-type", "accept"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const answer = await fetch(identity + url.pathname.slice(IDENTITY_PATH.length) + url.search, {
    method: request.method,
    headers,
    ...(hasBody ? { body: await request.arrayBuffer() } : {}),
    redirect: "manual",
  });
  const reply = new Headers({ "Cache-Control": "private, no-store" });
  for (const name of ["content-type", "location", "retry-after"]) {
    const value = answer.headers.get(name);
    if (value) reply.set(name, value);
  }
  return new Response(answer.body, { status: answer.status, headers: reply });
}

/** Identity itself checks the token, so a forged cookie never yields an account. */
export async function readRemoteUser(
  identity: string,
  token: string | undefined,
): Promise<Pick<User, "id" | "email" | "name"> | null> {
  if (!token) return null;
  const answer = await fetch(`${identity}/user`, { headers: { Authorization: `Bearer ${token}` } });
  if (!answer.ok) return null;
  const user = (await answer.json()) as { id?: string; email?: string; user_metadata?: { full_name?: unknown } };
  if (!user.id) return null;
  const name = user.user_metadata?.full_name;
  return {
    id: user.id,
    ...(user.email ? { email: user.email } : {}),
    ...(typeof name === "string" ? { name } : {}),
  };
}
