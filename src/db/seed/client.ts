// Betikler için (Next.js dışı) veritabanı istemcisi. "server-only" içe aktarmaz.
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../schema";

export function scriptDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL tanımlı değil");
  const client = postgres(url, { max: 1 });
  return { db: drizzle(client, { schema, casing: "snake_case" }), close: () => client.end() };
}
