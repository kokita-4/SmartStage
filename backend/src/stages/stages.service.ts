// SmartStage-Quartz-27

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type StageData = {
  titre: string;
  entreprise: string;
  ville: string;
  domaine: string;
  duree: string;
  description: string;
};

@Injectable()
export class StagesService {
  constructor(private prisma: PrismaService) {}

  // Afficher toutes les offres
  findAll() {
    return this.prisma.stage.findMany();
  }

  // Afficher une offre par ID
  findOne(id: number) {
    return this.prisma.stage.findUnique({
      where: { id },
    });
  }

  // Filtrer par ville
  findByVille(ville: string) {
    return this.prisma.stage.findMany({
      where: { ville },
    });
  }

  // Ajouter une offre
  create(data: StageData) {
    return this.prisma.stage.create({
      data,
    });
  }

  // Modifier une offre
  async update(id: number, data: Partial<StageData>) {
    const stage = await this.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return this.prisma.stage.update({
      where: { id },
      data,
    });
  }

  // Supprimer une offre
  async remove(id: number) {
    const stage = await this.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return this.prisma.stage.delete({
      where: { id },
    });
  }
}