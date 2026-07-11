import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { SyncController } from './sync.controller';
import { SyncService } from './sync.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'metrics-processing',
    }),
  ],
  controllers: [SyncController],
  providers: [SyncService],
})
export class SyncModule {}
