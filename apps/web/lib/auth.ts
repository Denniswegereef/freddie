import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { openDatabase } from "@/db";
import { getDatabasePath } from "@/db/path";

function createAuth() {
  const {
    BETTER_AUTH_URL,
    BETTER_AUTH_SECRET,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
  } = process.env;

  if (
    !BETTER_AUTH_URL ||
    !BETTER_AUTH_SECRET ||
    !GOOGLE_CLIENT_ID ||
    !GOOGLE_CLIENT_SECRET
  ) {
    return null;
  }

  return betterAuth({
    baseURL: BETTER_AUTH_URL,
    secret: BETTER_AUTH_SECRET,
    database: drizzleAdapter(openDatabase(getDatabasePath()), {
      provider: "sqlite",
    }),
    account: { encryptOAuthTokens: true },
    socialProviders: {
      google: {
        clientId: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
      },
    },
  });
}

let auth: ReturnType<typeof createAuth>;

export function getAuth() {
  auth ??= createAuth();
  return auth;
}
