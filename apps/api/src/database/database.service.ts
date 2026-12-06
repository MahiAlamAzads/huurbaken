import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Pool, type QueryResult, type QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private pool: Pool | null = null;

  constructor() {
    const connectionString = process.env.DATABASE_URL?.trim();
    if (connectionString) {
      const useSsl =
        !connectionString.includes('localhost') &&
        !connectionString.includes('127.0.0.1') &&
        !connectionString.includes('sslmode=disable');

      this.pool = new Pool({
        connectionString,
        max: Number(process.env.PG_POOL_MAX ?? 5),
        idleTimeoutMillis: 10_000,
        connectionTimeoutMillis: 8_000,
        ssl: useSsl ? { rejectUnauthorized: false } : undefined,
      });

      this.pool.on('error', (err) => {
        this.logger.error(`Unexpected Postgres pool error: ${err.message}`);
      });
    } else if (process.env.NODE_ENV === 'production') {
      this.logger.error('DATABASE_URL is not configured in production environment.');
    }
  }

  isConfigured(): boolean {
    return this.pool !== null;
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ): Promise<QueryResult<T>> {
    if (!this.pool) {
      throw new Error('PostgreSQL database is not configured (missing DATABASE_URL).');
    }
    return this.pool.query<T>(text, params);
  }

  async ping(): Promise<{ connected: boolean; latencyMs?: number }> {
    if (!this.pool) return { connected: false };
    const start = Date.now();
    try {
      await this.pool.query('SELECT 1');
      return { connected: true, latencyMs: Date.now() - start };
    } catch (err) {
      this.logger.error(`Database health ping failed: ${(err as Error).message}`);
      return { connected: false };
    }
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.end().catch(() => null);
    }
  }
}
