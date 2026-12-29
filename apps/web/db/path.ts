import { resolve } from "node:path";

export function getDatabasePath() {
  return resolve(
    /* turbopackIgnore: true */ process.env.DATABASE_PATH || "freddie.sqlite",
  );
}
