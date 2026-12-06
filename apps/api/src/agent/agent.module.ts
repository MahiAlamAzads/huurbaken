import { Module } from '@nestjs/common';
import { InquiriesModule } from '../inquiries/inquiries.module';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';
import { PropertiesService } from './properties.service';

@Module({
  imports: [InquiriesModule],
  controllers: [AgentController],
  providers: [PropertiesService, AgentService],
  exports: [PropertiesService, AgentService],
})
export class AgentModule {}
