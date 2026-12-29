import { sql } from "drizzle-orm";

export const now = sql`(unixepoch() * 1000)`;
