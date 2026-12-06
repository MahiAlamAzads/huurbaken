import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { HealthController } from './health/health.controller';
import { InquiriesModule } from './inquiries/inquiries.module';
import { AgentModule } from './agent/agent.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [DatabaseModule, InquiriesModule, AgentModule, AdminModule],
  controllers: [HealthController],
})
export class AppModule {}
