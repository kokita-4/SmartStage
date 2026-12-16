// SmartStage-Quartz-27

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';

import { StagesService } from './stages.service';
import type { StageData } from './stages.service';

@Controller('stages')
export class StagesController {
  constructor(private readonly service: StagesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.service.findByVille(ville);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return stage;
  }

  @Post()
  create(@Body() data: StageData) {
    return this.service.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<StageData>,
  ) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}