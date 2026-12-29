import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { expect, test, vi } from "vitest";
import { POST } from "@/app/api/auth/[...all]/route";
import * as database from "@/db";

test("Google sign-in starts through Better Auth without contacting Google", async () => {
  const db = database.openDatabase(":memory:");
  const origin = "http://localhost:3000";
  const fetch = vi
    .fn()
    .mockRejectedValue(new Error("Unexpected network request"));

  try {
    migrate(db, { migrationsFolder: "./drizzle" });
    vi.spyOn(database, "openDatabase").mockReturnValue(db);
    vi.stubGlobal("fetch", fetch);
    vi.stubEnv("BETTER_AUTH_URL", origin);
    vi.stubEnv(
      "BETTER_AUTH_SECRET",
      "test-only-secret-for-google-sign-in-1234567890",
    );
    vi.stubEnv("GOOGLE_CLIENT_ID", "test.apps.googleusercontent.com");
    vi.stubEnv("GOOGLE_CLIENT_SECRET", "test-client-secret");

    const response = await POST(
      new Request(`${origin}/api/auth/sign-in/social`, {
        method: "POST",
        headers: { "content-type": "application/json", origin },
        body: JSON.stringify({ provider: "google", callbackURL: "/" }),
      }),
    );

    expect(response.status).toBe(200);
    const { url } = await response.json();
    const redirect = new URL(url);
    expect(redirect.origin).toBe("https://accounts.google.com");
    expect(redirect.searchParams.get("redirect_uri")).toBe(
      `${origin}/api/auth/callback/google`,
    );
    expect(redirect.searchParams.get("state")).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    db.$client.close();
  }
});
