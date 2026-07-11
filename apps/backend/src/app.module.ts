import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { SyncModule } from './sync/sync.module';
import { AIModule } from './ai/ai.module';

@Module({
  imports: [
    // Connects to the Redis Docker container you started in Codespaces
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
    SyncModule,
    AIModule,
  ],
})
export class AppModule {}
