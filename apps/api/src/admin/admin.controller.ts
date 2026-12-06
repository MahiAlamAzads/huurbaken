import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { InquiriesService } from '../inquiries/inquiries.service';
import { PropertiesService } from '../agent/properties.service';
import { AgentService } from '../agent/agent.service';
import {
  AdminAuthGuard,
  type AdminSessionPayload,
  getAdminCredentials,
  signAdminToken,
} from './admin.auth';
import {
  AdminLoginDto,
  AiBriefDto,
  CreatePropertyAdminDto,
  UpdateInquiryAdminDto,
  UpdatePropertyAdminDto,
} from './dto/admin.dto';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly inquiriesService: InquiriesService,
    private readonly propertiesService: PropertiesService,
    private readonly agentService: AgentService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: AdminLoginDto) {
    const creds = getAdminCredentials();
    if (
      dto.email.trim().toLowerCase() !== creds.email ||
      dto.password !== creds.password
    ) {
      throw new UnauthorizedException('Invalid admin email or password.');
    }

    const session: AdminSessionPayload = {
      email: creds.email,
      name: 'Lukas Lindemann',
      role: 'acquisition_director',
      exp: Date.now() + 1000 * 60 * 60 * 12, // 12h session
    };

    return {
      token: signAdminToken(session),
      user: {
        email: session.email,
        name: session.name,
        role: session.role,
      },
      expiresAt: new Date(session.exp).toISOString(),
    };
  }

  @UseGuards(AdminAuthGuard)
  @Get('analytics')
  getAnalytics() {
    const inquiryAnalytics = this.inquiriesService.getAnalytics();
    const properties = this.propertiesService.findAll();
    const avgGrossYieldPercent =
      properties.length > 0
        ? Number(
            (
              properties.reduce((sum, p) => sum + p.grossYieldPercent, 0) /
              properties.length
            ).toFixed(2),
          )
        : 0;
    const totalCatalogValueEur = properties.reduce((s, p) => s + p.priceEur, 0);

    return {
      inquiries: inquiryAnalytics,
      catalog: {
        totalProperties: properties.length,
        totalUnits: properties.reduce((s, p) => s + p.units, 0),
        avgGrossYieldPercent,
        totalCatalogValueEur,
      },
      agent: this.agentService.getAgentStatus(),
    };
  }

  @UseGuards(AdminAuthGuard)
  @Get('inquiries')
  listInquiries(
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('propertyType') propertyType?: string,
    @Query('desk') desk?: string,
  ) {
    return this.inquiriesService.findAll({ q, status, propertyType, desk });
  }

  @UseGuards(AdminAuthGuard)
  @Get('inquiries/export/csv')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="huurbaken-inquiries.csv"')
  exportCsv(
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('propertyType') propertyType?: string,
    @Query('desk') desk?: string,
  ) {
    return this.inquiriesService.exportCsv({ q, status, propertyType, desk });
  }

  @UseGuards(AdminAuthGuard)
  @Patch('inquiries/:referenceCode')
  updateInquiry(
    @Param('referenceCode') referenceCode: string,
    @Body() dto: UpdateInquiryAdminDto,
    @Req() req: { adminUser?: AdminSessionPayload },
  ) {
    return this.inquiriesService.updateAdmin(
      referenceCode,
      dto,
      req.adminUser?.name || 'Admin Desk',
    );
  }

  @UseGuards(AdminAuthGuard)
  @Delete('inquiries/:referenceCode')
  deleteInquiry(@Param('referenceCode') referenceCode: string) {
    return this.inquiriesService.remove(referenceCode);
  }

  @UseGuards(AdminAuthGuard)
  @Post('inquiries/:referenceCode/ai-brief')
  @HttpCode(HttpStatus.OK)
  async generateBrief(
    @Param('referenceCode') referenceCode: string,
    @Body() dto: AiBriefDto,
  ) {
    const inquiry = this.inquiriesService.findFullByReferenceCode(referenceCode);
    return this.agentService.generateUnderwritingBrief(
      inquiry,
      dto.locale || inquiry.locale,
    );
  }

  @UseGuards(AdminAuthGuard)
  @Get('properties')
  listProperties() {
    return this.propertiesService.findAll();
  }

  @UseGuards(AdminAuthGuard)
  @Post('properties')
  @HttpCode(HttpStatus.CREATED)
  createProperty(@Body() dto: CreatePropertyAdminDto) {
    return this.propertiesService.create(dto);
  }

  @UseGuards(AdminAuthGuard)
  @Patch('properties/:id')
  updateProperty(
    @Param('id') id: string,
    @Body() dto: UpdatePropertyAdminDto,
  ) {
    return this.propertiesService.update(id, dto);
  }

  @UseGuards(AdminAuthGuard)
  @Delete('properties/:id')
  deleteProperty(@Param('id') id: string) {
    return this.propertiesService.remove(id);
  }
}
