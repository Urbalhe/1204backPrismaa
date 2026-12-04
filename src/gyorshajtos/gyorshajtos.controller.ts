import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GyorshajtosService } from './gyorshajtos.service.js';
import { CreateGyorshajtoDto } from './dto/create-gyorshajto.dto.js';
import { UpdateGyorshajtoDto } from './dto/update-gyorshajto.dto.js';

@Controller('gyorshajtos')
export class GyorshajtosController {
  constructor(private readonly gyorshajtosService: GyorshajtosService) {}

  @Post()
  create(@Body() createGyorshajtoDto: CreateGyorshajtoDto) {
    return this.gyorshajtosService.create(createGyorshajtoDto);
  }

  @Get()
  findAll() {
    return this.gyorshajtosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gyorshajtosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGyorshajtoDto: UpdateGyorshajtoDto) {
    return this.gyorshajtosService.update(+id, updateGyorshajtoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gyorshajtosService.remove(+id);
  }
}
