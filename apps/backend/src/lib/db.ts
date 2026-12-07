import { Pool } from "pg"

let pool: Pool | null = null

/** Returns a lazily initialized PostgreSQL pool configured from DATABASE_URL. */
export function getDbPool(): Pool {
  if (!pool) {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
      throw new Error("DATABASE_URL environment variable is not set")
    }

    pool = new Pool({
      connectionString: databaseUrl,
      max: 10,
      idleTimeoutMillis: 30000,
    })
  }
  return pool
}

export async function queryDb<T = any>(text: string, params?: any[]): Promise<T[]> {
  const p = getDbPool()
  const res = await p.query(text, params)
  return res.rows
}
