import { Injectable } from '@nestjs/common';
import { CreateZeneszamokDto } from './dto/create-zeneszamok.dto.js';
import { UpdateZeneszamokDto } from './dto/update-zeneszamok.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ZeneszamokService {
  db:PrismaService
  constructor(db:PrismaService) {
    this.db = db;
  }
  create(createZeneszamokDto: CreateZeneszamokDto) {
    return 'This action adds a new zeneszamok';
  }

  findAll() {
    return `This action returns all zeneszamok`;
  }

  findOne(id: number) {
    return `This action returns a #${id} zeneszamok`;
  }

  update(id: number, updateZeneszamokDto: UpdateZeneszamokDto) {
    return `This action updates a #${id} zeneszamok`;
  }

  remove(id: number) {
    return `This action removes a #${id} zeneszamok`;
  }
}
