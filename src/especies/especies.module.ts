import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesService } from './especies.service';
import { EspeciesController } from './especies.controller';
import { Especie } from './entities/especie.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Especie])], // <-- Esto es lo que faltaba
  controllers: [EspeciesController],
  providers: [EspeciesService],
})
export class EspeciesModule {}