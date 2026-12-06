import { Module } from '@nestjs/common';
import { InquiriesModule } from '../inquiries/inquiries.module';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';

@Module({
  imports: [InquiriesModule],
  controllers: [AgentController],
  providers: [AgentService],
})
export class AgentModule {}
