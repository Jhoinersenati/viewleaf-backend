import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesService } from './especies.service';
import { EspeciesController } from './especies.controller';
import { Especie } from './entities/especie.entity';
import { Identificacion } from './entities/identificacion.entity'; // <--- Importa la nueva entidad
import { Usuario } from './entities/usuario.entity'; // Importa la nueva entidad

@Module({
  imports: [TypeOrmModule.forFeature([Especie, Identificacion, Usuario])], // <-- Esto es lo que faltaba
  controllers: [EspeciesController],
  providers: [EspeciesService],
})
export class EspeciesModule {}