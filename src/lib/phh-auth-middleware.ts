import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getPlayerSession } from "./phh-identity.server";

export const requirePhhPlayer = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const request = getRequest();
  const user = request ? await getPlayerSession() : null;
  if (!user) throw new Response("Unauthorized", { status: 401 });
  return next({ context: { userId: user.id } });
});
