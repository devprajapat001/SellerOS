import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);

  constructor(@InjectQueue('metrics-processing') private readonly metricsQueue: Queue) {}

  async processScrapedMetrics(payload: any): Promise<void> {
    this.logger.log(`Enqueuing structural raw parsing jobs for Seller: ${payload.sellerId}`);
    
    await this.metricsQueue.add('process-raw-payload', {
      payload
    }, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000
      },
      removeOnComplete: true
    });
  }
}
