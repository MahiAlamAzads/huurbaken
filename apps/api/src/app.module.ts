import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { InquiriesModule } from './inquiries/inquiries.module';
import { AgentModule } from './agent/agent.module';

@Module({
  imports: [InquiriesModule, AgentModule],
  controllers: [HealthController],
})
export class AppModule {}
