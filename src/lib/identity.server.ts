// The app's own access to its sign-in accounts. Callers authorise the signed-in user first.
import { IdentityServiceClient } from "@lovableapis/identity";

import { lovable } from "@/integrations/lovable.server";

let identity: IdentityServiceClient | null = null;

export function getIdentity(): IdentityServiceClient {
  identity ??= new IdentityServiceClient({
    accessTokenProvider: lovable.auth.service.accessTokenProvider({
      resource: "https://identity.lovableapis.com",
      scope: "https://www.lovableapis.com/scope/identity.users",
    }),
  });
  return identity;
}
