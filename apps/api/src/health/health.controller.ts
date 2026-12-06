import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'huurbaken-api',
      framework: 'NestJS',
      timestamp: new Date().toISOString(),
    };
  }
}
