import { Pool, type PoolClient } from "pg";

let pool: Pool | undefined;

function connectionUrl(): string {
  const url = process.env["SUPABASE_DB_URL"] ?? process.env["NETLIFY_DB_URL"];
  if (!url) throw new Error("Missing SUPABASE_DB_URL");
  return url;
}

export function phhDatabase() {
  pool ??= new Pool({
    connectionString: connectionUrl(),
    ssl: process.env["NODE_ENV"] === "production" ? { rejectUnauthorized: false } : undefined,
    max: 10,
  });
  return { pool };
}

export async function withPlayer<T>(
  playerId: string | null,
  run: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await phhDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL statement_timeout = '8s'");
    await client.query(playerId ? "SET LOCAL ROLE authenticated" : "SET LOCAL ROLE anon");
    await client.query("SELECT set_config('phh.player_id', $1, true)", [playerId ?? ""]);
    if (playerId) {
      await client.query("SELECT set_config('request.jwt.claim.sub', $1, true)", [playerId]);
    }
    const value = await run(client);
    await client.query("COMMIT");
    return value;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
