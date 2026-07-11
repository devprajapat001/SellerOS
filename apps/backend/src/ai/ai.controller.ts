import { Controller, Post, Body, HttpCode, HttpStatus, Logger, InternalServerErrorException } from '@nestjs/common';
import { AIService } from './ai.service';

@Controller('ai')
export class AIController {
  private readonly logger = new Logger(AIController.name);

  constructor(private readonly aiService: AIService) {}

  /**
   * Endpoint: POST /api/v1/ai/audit/ppc
   * Purpose: Manually trigger a synchronous AI audit for a specific PPC payload.
   * Useful for the web dashboard when a user clicks "Generate Instant Insight".
   */
  @Post('audit/ppc')
  @HttpCode(HttpStatus.OK)
  async triggerPpcAudit(@Body() payload: { metrics: any[] }) {
    this.logger.log(`Received manual AI PPC audit request for ${payload.metrics?.length || 0} records.`);
    
    if (!payload.metrics || !Array.isArray(payload.metrics)) {
      throw new InternalServerErrorException('Invalid payload structure. Metrics array required.');
    }

    try {
      // Direct pass-through to the Gemini service
      const insights = await this.aiService.runPpcOptimizationAudit(payload.metrics);
      
      return {
        status: 'success',
        timestamp: new Date().toISOString(),
        data: insights
      };
    } catch (error) {
      this.logger.error(`AI Audit Generation Failed: ${error.message}`);
      throw new InternalServerErrorException('Failed to generate AI insights.');
    }
  }
}
