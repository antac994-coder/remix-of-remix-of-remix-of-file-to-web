import { createMiddleware } from "@tanstack/react-start";
import { getPlayerSession } from "./phh-identity.server";

export const requirePhhPlayer = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const user = await getPlayerSession();
  if (!user) throw new Response("Unauthorized", { status: 401 });
  return next({ context: { userId: user.id } });
});
