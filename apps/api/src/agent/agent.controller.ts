import { Body, Controller, Get, HttpCode, HttpStatus, Post, Query } from '@nestjs/common';
import { AgentService } from './agent.service';
import { ChatAgentDto } from './dto/chat-agent.dto';

@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Get('status')
  getStatus() {
    return this.agentService.getAgentStatus();
  }

  @Get('properties')
  listProperties(
    @Query('city') city?: string,
    @Query('type') type?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('minYield') minYield?: string,
    @Query('locale') locale?: string,
  ) {
    return this.agentService.listProperties({
      city,
      type,
      maxPrice,
      minYield,
      locale,
    });
  }

  @Post('chat')
  @HttpCode(HttpStatus.OK)
  chat(@Body() dto: ChatAgentDto) {
    return this.agentService.chat(dto);
  }
}
