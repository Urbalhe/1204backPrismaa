import { Test, TestingModule } from '@nestjs/testing';
import { GyorshajtosController } from './gyorshajtos.controller.js';
import { GyorshajtosService } from './gyorshajtos.service.js';

describe('GyorshajtosController', () => {
  let controller: GyorshajtosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GyorshajtosController],
      providers: [GyorshajtosService],
    }).compile();

    controller = module.get<GyorshajtosController>(GyorshajtosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
