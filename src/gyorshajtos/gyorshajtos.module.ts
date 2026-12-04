import { Module } from '@nestjs/common';
import { GyorshajtosService } from './gyorshajtos.service.js';
import { GyorshajtosController } from './gyorshajtos.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports : [PrismaModule],
  controllers: [GyorshajtosController],
  providers: [GyorshajtosService],
})
export class GyorshajtosModule {}
