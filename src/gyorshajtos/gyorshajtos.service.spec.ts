import { Test, TestingModule } from '@nestjs/testing';
import { GyorshajtosService } from './gyorshajtos.service.js';

describe('GyorshajtosService', () => {
  let service: GyorshajtosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GyorshajtosService],
    }).compile();

    service = module.get<GyorshajtosService>(GyorshajtosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
