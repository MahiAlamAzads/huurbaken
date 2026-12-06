import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { InquiriesModule } from './inquiries/inquiries.module';
import { AgentModule } from './agent/agent.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [InquiriesModule, AgentModule, AdminModule],
  controllers: [HealthController],
})
export class AppModule {}
