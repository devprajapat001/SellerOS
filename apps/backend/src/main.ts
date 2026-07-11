import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  
  // Prefix all routes with /api/v1
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  Logger.log(`🚀 SellerOS AI Backend running on http://localhost:${port}/api/v1`);
}
bootstrap();
