import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class AIService {
  private aiEngine: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException('Missing GEMINI_API_KEY initialization token variable inside deployment contexts.');
    }
    // Correct 2026 GoogleGenAI standard client configuration initialization syntax
    this.aiEngine = new GoogleGenAI({ apiKey });
  }

  async runPpcOptimizationAudit(metricsData: any[]): Promise<any> {
    const targetModel = 'gemini-2.5-pro';
    const systemInstruction = `
      You are an elite, enterprise-grade Amazon India Marketplace PPC Domain Expert.
      Analyze the input performance payload context records. Identify structural target anomalies across ACOS, TACOS, and conversion bleed points.
      Return a strictly structured JSON response listing top campaigns responsible for wasted spend along with tactical actions.
      Output format framework schema:
      {
        "metricsSummary": { "wastedSpendTotal": 0.00 },
        "criticalActionableRecommendations": [
           { "campaignId": "string", "issue": "string", "tacticalAction": "string", "financialImpactEstimate": 0.00 }
        ]
      }
    `;

    try {
      const response = await this.aiEngine.models.generateContent({
        model: targetModel,
        contents: [
          { role: 'system', parts: [{ text: systemInstruction }] },
          { role: 'user', parts: [{ text: JSON.stringify(metricsData) }] }
        ],
        config: {
          responseMimeType: 'application/json',
          temperature: 0.1
        }
      });

      const responseText = response.text();
      if (!responseText) throw new Error('Empty optimization inference stream output returned from Gemini instance.');
      return JSON.parse(responseText);
    } catch (error) {
      throw new InternalServerErrorException(`Gemini execution subsystem fault: ${error.message}`);
    }
  }
}
