import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { expect, test } from "vitest";
import { openDatabase } from "./index";
import { session, user } from "./schema";

test("the initial migration persists profiles and cascades user deletion to sessions", () => {
  const db = openDatabase(":memory:");

  try {
    migrate(db, { migrationsFolder: "./drizzle" });
    db.insert(user)
      .values({
        id: "user-1",
        name: "Freddie Mercury",
        email: "freddie@example.com",
      })
      .run();
    db.insert(session)
      .values({
        id: "session-1",
        userId: "user-1",
        token: "test-token",
        expiresAt: new Date("2030-01-01"),
      })
      .run();

    expect(db.select().from(user).get()).toMatchObject({
      name: "Freddie Mercury",
      email: "freddie@example.com",
    });
    expect(db.select().from(session).get()?.userId).toBe("user-1");

    db.delete(user).run();

    expect(db.select().from(session).all()).toEqual([]);
  } finally {
    db.$client.close();
  }
});
