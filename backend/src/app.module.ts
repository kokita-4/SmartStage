import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StagesModule } from './stages/stages.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [StagesModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
