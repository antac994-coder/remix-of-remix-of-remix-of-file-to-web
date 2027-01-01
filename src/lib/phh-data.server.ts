import { withPlayer } from "./phh-db.server";
import { playerRpcs } from "./phh-rpcs";

const tables = {
  site_states: { columns: ["key", "data", "version"], update: ["data"] },
  user_roles: { columns: ["user_id", "role"] },
  profiles: { columns: ["id", "username", "data", "extras", "suspended", "approved", "version"], update: ["data", "extras", "suspended", "approved"] },
  admin_members: { columns: ["user_id", "role_name", "permissions", "active"] },
  admin_private_states: { columns: ["key", "data"] },
  phh_tqtp_history: { columns: ["user_id", "slot_index", "created_at"] },
  clans: { columns: ["id", "data", "version"], update: ["data"], insert: ["id", "data"], remove: true },
  architecture_plans: {
    columns: ["id", "scope", "owner_id", "clan_id", "name", "data", "item_count", "updated_at"],
    update: ["name", "data"],
    insert: ["scope", "owner_id", "clan_id", "name", "data"],
  },
} satisfies Record<string, TableRules>;

interface TableRules {
  columns: readonly string[];
  update?: readonly string[];
  insert?: readonly string[];
  remove?: boolean;
}
type Client = Parameters<Parameters<typeof withPlayer>[1]>[0];

class InvalidRequest extends Error {}
const reject = (): never => { throw new InvalidRequest("bad_request"); };
const quote = (field: string) => `"${field.replace(/"/g, '""')}"`;
const isObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value && typeof value === "object" && !Array.isArray(value));

function bodyParams(request: Request): Promise<Record<string, unknown>> {
  return request.text().then(text => {
    if (text.length > 2_000_000) return reject();
    try {
      const body: unknown = JSON.parse(text);
      return isObject(body) ? body : reject();
    } catch {
      return reject();
    }
  });
}

type RpcRow = { arg_names: string[] | null; arg_types: string[]; returns_rows: boolean; defaults: number };

export async function runRpc(client: Client, name: string, args: Record<string, unknown>): Promise<unknown> {
  const metadata = await client.query<RpcRow>(
    `SELECT p.proargnames[1:p.pronargs] AS arg_names,
            ARRAY(SELECT t.typname::text FROM unnest(p.proargtypes) WITH ORDINALITY AS a(oid, pos)
             JOIN pg_type AS t ON t.oid = a.oid ORDER BY a.pos) AS arg_types,
            p.proretset AS returns_rows, p.pronargdefaults AS defaults
     FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname = 'public' AND p.proname = $1 AND has_function_privilege(p.oid, 'EXECUTE')`,
    [name],
  );
  const expected = Object.keys(args);
  const signatures: RpcRow[] = metadata.rows;
  const candidates = signatures.filter(row => {
    const names = row.arg_names ?? [];
    return expected.every(key => names.includes(key)) &&
      names.slice(0, names.length - row.defaults).every(key => Object.hasOwn(args, key));
  });
  if (candidates.length !== 1) return reject();
  const rpc = candidates[0]!;
  const parameters = expected.map(key => {
    const type = rpc.arg_types[(rpc.arg_names ?? []).indexOf(key)];
    return (type === "json" || type === "jsonb") && args[key] !== null ? JSON.stringify(args[key]) : args[key];
  });
  const named = expected.map((key, index) => `${quote(key)} => $${index + 1}`).join(", ");
  const call = `public.${quote(name)}(${named})`;
  const { rows } = await client.query<{ data: unknown }>(
    rpc.returns_rows
      ? `SELECT coalesce(jsonb_agg(row), '[]'::jsonb) AS data FROM ${call} AS row`
      : `SELECT to_jsonb(${call}) AS data`,
    parameters,
  );
  return rows[0]?.data ?? null;
}

function windowValue(value: string | null, fallback: number, max: number): number {
  if (value === null) return fallback;
  if (!/^\d+$/.test(value)) return reject();
  return Math.min(Number(value), max);
}

async function tableRequest(
  client: Client,
  name: string,
  rules: TableRules,
  url: URL,
  method: string,
  body?: Record<string, unknown>,
) {
  const table = `public.${quote(name)}`;
  const args: unknown[] = [];
  const parameter = (value: unknown) => { args.push(value); return `$${args.length}`; };
  const column = (key: string) => rules.columns.includes(key) ? quote(key) : reject();
  const pick = (url.searchParams.get("select") ?? rules.columns.join(",")).split(",").map(column).join(", ");
  const where: string[] = [];
  for (const [key, value] of url.searchParams) {
    if (["select", "order", "limit", "offset"].includes(key)) continue;
    if (!value.startsWith("eq.")) return reject();
    where.push(`${column(key)} = ${parameter(value.slice(3))}`);
  }
  const filter = where.length ? ` WHERE ${where.join(" AND ")}` : "";
  if (method === "GET") {
    const order = (url.searchParams.get("order") ?? "").split(",").filter(Boolean).map(part => {
      const [field, direction, ...other] = part.split(".");
      if (!field || other.length || ![undefined, "asc", "desc"].includes(direction)) return reject();
      return `${column(field)} ${direction === "desc" ? "DESC" : "ASC"}`;
    });
    const ordering = order.length ? ` ORDER BY ${order.join(", ")}` : "";
    const offset = parameter(windowValue(url.searchParams.get("offset"), 0, 1000000));
    const limit = parameter(windowValue(url.searchParams.get("limit"), 1000, 1000));
    return (await client.query(`SELECT ${pick} FROM ${table}${filter}${ordering} OFFSET ${offset} LIMIT ${limit}`, args)).rows;
  }

  const mutationKey = name === "site_states" ? "key" : "id";
  const keyed = url.searchParams.get(mutationKey)?.startsWith("eq.");
  if (method === "DELETE") {
    if (!rules.remove || !keyed) return reject();
    return (await client.query(`DELETE FROM ${table}${filter} RETURNING ${pick}`, args)).rows;
  }
  const fields = Object.keys(body ?? {});
  const allowed: readonly string[] | undefined = method === "PATCH" ? rules.update : rules.insert;
  if (!body || !fields.length || !allowed || fields.some(key => !allowed.includes(key))) return reject();
  if (method === "PATCH" && !keyed) return reject();
  if (method === "POST" && where.length) return reject();
  const values = fields.map(field => {
    const value = body[field];
    return parameter(["data", "extras"].includes(field) && value !== null ? JSON.stringify(value) : value);
  });
  const clause = method === "PATCH"
    ? `UPDATE ${table} SET ${fields.map((key, index) => `${quote(key)} = ${values[index]}`).join(", ")}${filter}`
    : `INSERT INTO ${table} (${fields.map(quote).join(", ")}) VALUES (${values.join(", ")})`;
  return (await client.query(`${clause} RETURNING ${pick}`, args)).rows;
}

const response = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

export async function handlePhhData(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/phh-data\/rest\/v1\//, "");
  const rpc = /^rpc\/([a-z_]+)$/.exec(path)?.[1];
  const table = Object.hasOwn(tables, path) ? tables[path as keyof typeof tables] : undefined;
  if ((!rpc || !playerRpcs.has(rpc)) && !table) return response({ message: "not_found" }, 404);
  if (rpc && request.method !== "POST") return response({ message: "method_not_allowed" }, 405);
  if (request.method !== "GET" && (
    request.headers.get("origin") !== url.origin ||
    !request.headers.get("content-type")?.startsWith("application/json") && request.method !== "DELETE"
  )) return response({ message: "not_allowed" }, 403);

  try {
    const { readPlayerFromRequest } = await import("./phh-identity.server");
    const user = await readPlayerFromRequest(request);
    const needsBody = request.method === "PATCH" || request.method === "POST";
    if (!user && !rpc && request.method !== "GET") return response({ message: "not_allowed" }, 403);
    const body = needsBody ? await bodyParams(request) : undefined;
    const value = await withPlayer(user?.id ?? null, client => rpc
      ? runRpc(client, rpc, body ?? {})
      : tableRequest(client, path, table!, url, request.method, body));
    return response(value);
  } catch (error) {
    if (error instanceof InvalidRequest) return response({ message: "bad_request" }, 400);
    if (error instanceof Error) {
      const code = "code" in error ? error.code : undefined;
      if (code === "42501") return response({ message: "not_allowed" }, 403);
      if (code === "23505") return response({ message: "conflict" }, 409);
      if (code === "P0001" && /^[a-z][a-z_]{1,63}$/.test(error.message)) {
        return response({ message: error.message }, 400);
      }
    }
    console.error("[phh-data] database request unavailable", rpc ?? path);
    return response({ message: "unavailable" }, 503);
  }
}
