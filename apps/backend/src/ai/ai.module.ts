import { Module } from '@nestjs/common';
import { AIService } from './ai.service';
import { MetricsProcessorWorker } from './processor.worker';

@Module({
  providers: [AIService, MetricsProcessorWorker],
  exports: [AIService],
})
export class AIModule {}
