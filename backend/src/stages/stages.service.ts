import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class StagesService implements OnModuleDestroy {
  private prisma = new PrismaClient();

  findAll() {
    return this.prisma.stage.findMany();
  }

  findOne(id: number) {
    return this.prisma.stage.findUnique({
      where: { id },
    });
  }

  findByVille(ville: string) {
    return this.prisma.stage.findMany({
      where: { ville },
    });
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}