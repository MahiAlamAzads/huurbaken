import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  async check() {
    const dbStatus = await this.db.ping();
    return {
      status: dbStatus.connected || !this.db.isConfigured() ? 'ok' : 'degraded',
      service: 'huurbaken-api',
      framework: 'NestJS',
      database: dbStatus.connected ? 'postgresql-connected' : 'unconfigured',
      databaseLatencyMs: dbStatus.latencyMs,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY),
      timestamp: new Date().toISOString(),
    };
  }
}
