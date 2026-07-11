import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { SyncService } from './sync.service';

@Controller('api/sync')
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post('metrics')
  @HttpCode(HttpStatus.ACCEPTED)
  async ingestExtensionMetrics(@Body() payload: any) {
    // Immediate async structural extraction handoff to prevent scraper thread bottlenecks
    await this.syncService.processScrapedMetrics(payload);
    return { status: 'QUEUED_FOR_PROCESSING' };
  }
}
