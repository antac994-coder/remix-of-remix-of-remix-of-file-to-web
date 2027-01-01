import { getDatabase } from "@netlify/database";

export function phhDatabase() {
  return getDatabase();
}

export async function withPlayer<T>(
  playerId: string | null,
  run: (client: Awaited<ReturnType<ReturnType<typeof phhDatabase>["pool"]["connect"]>>) => Promise<T>,
): Promise<T> {
  const db = phhDatabase();
  const client = await db.pool.connect();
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
