import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { GyorshajtosModule } from './gyorshajtos/gyorshajtos.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), GyorshajtosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
