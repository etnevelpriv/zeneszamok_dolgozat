import { Module } from '@nestjs/common';
import { ZeneszamokService } from './zeneszamok.service.js';
import { ZeneszamokController } from './zeneszamok.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [ZeneszamokController],
  providers: [ZeneszamokService, PrismaService],
})
export class ZeneszamokModule {}
