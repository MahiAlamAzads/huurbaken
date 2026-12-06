import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { InquiriesService } from './inquiries.service';

@Controller('inquiries')
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createInquiryDto: CreateInquiryDto) {
    return this.inquiriesService.create(createInquiryDto);
  }

  @Get('stats')
  getStats() {
    return this.inquiriesService.getSummaryStats();
  }

  @Get(':referenceCode')
  findOne(@Param('referenceCode') referenceCode: string) {
    return this.inquiriesService.findByReferenceCode(referenceCode);
  }
}
