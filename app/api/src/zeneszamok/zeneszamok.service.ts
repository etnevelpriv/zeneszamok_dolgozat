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
    return this.db.zeneszam.findMany()
  }

  findOne(id: number) {
    return this.db.zeneszam.findUniqueOrThrow({where:{id}});
  }

  update(id: number, updateZeneszamokDto: UpdateZeneszamokDto) {
    return this.db.zeneszam.update({
      where:{id},
      data:updateZeneszamokDto
    })
  }

  remove(id: number) {
    return `This action removes a #${id} zeneszamok`;
  }
}
