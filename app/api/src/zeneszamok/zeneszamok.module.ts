import { Module } from '@nestjs/common';
import { ZeneszamokService } from './zeneszamok.service.js';
import { ZeneszamokController } from './zeneszamok.controller.js';

@Module({
  controllers: [ZeneszamokController],
  providers: [ZeneszamokService],
})
export class ZeneszamokModule {}
