import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { AIService } from './ai.service';
import { Logger } from '@nestjs/common';

@Processor('metrics-processing')
export class MetricsProcessorWorker {
  private readonly logger = new Logger(MetricsProcessorWorker.name);

  constructor(private readonly aiService: AIService) {}

  @Process('process-raw-payload')
  async handleMetricProcessingJob(job: Job<any>) {
    this.logger.log(`Executing background async structural optimization job wrapper pipeline: ${job.id}`);
    const { payload } = job.data;

    try {
      // Execute the optimization audit directly through the verified Gemini framework pipeline
      const analysisResult = await this.aiService.runPpcOptimizationAudit(payload.metrics);
      
      this.logger.log(`AI Analysis pipeline task completed for execution root. Persisting insight data tree structures.`);
      // Proceed to save records down into pgTable schema definitions...
    } catch (error) {
      this.logger.error(`Critical parsing thread crash during batch process step: ${error.message}`);
      throw error;
    }
  }
}
