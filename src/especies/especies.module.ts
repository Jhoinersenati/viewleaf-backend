import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesService } from './especies.service';
import { EspeciesController } from './especies.controller';
import { Especie } from './entities/especie.entity';
import { Identificacion } from './entities/identificacion.entity'; // <--- Importa la nueva entidad
import { Usuario } from './entities/usuario.entity'; // Importa la nueva entidad
import { Taxonomia } from './entities/taxonomia.entity';
import { OtrasEspecies } from './entities/otras-especies.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Especie, 
      Identificacion, 
      Usuario, 
      Taxonomia, 
      OtrasEspecies
    ])
  ],
  controllers: [EspeciesController],
  providers: [EspeciesService],
})
export class EspeciesModule {}