import { Injectable } from '@nestjs/common';
import { CreateGyorshajtoDto } from './dto/create-gyorshajto.dto.js';
import { UpdateGyorshajtoDto } from './dto/update-gyorshajto.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class GyorshajtosService {
  constructor(private readonly db: PrismaService) {}

  create(createGyorshajtoDto: CreateGyorshajtoDto) {
     return this.db.speedingTicket.create({ data: createGyorshajtoDto })
  }

  findAll() {
    return this.db.speedingTicket.findMany();
  }

  findOne(id: number) {
    return this.db.speedingTicket.findUniqueOrThrow({ where: { id } });
  }

  update(id: number, updateGyorshajtoDto: UpdateGyorshajtoDto) {
    return this.db.speedingTicket.update({ where: { id }, data: updateGyorshajtoDto });
  }

  remove(id: number) {
    return this.db.speedingTicket.delete({ where: { id } });
  }
}
