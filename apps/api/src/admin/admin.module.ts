import { Module } from '@nestjs/common';
import { InquiriesModule } from '../inquiries/inquiries.module';
import { AgentModule } from '../agent/agent.module';
import { AdminController } from './admin.controller';
import { AdminAuthGuard } from './admin.auth';

@Module({
  imports: [InquiriesModule, AgentModule],
  controllers: [AdminController],
  providers: [AdminAuthGuard],
})
export class AdminModule {}
