import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesModule } from './especies/especies.module';
import { Especie } from './especies/entities/especie.entity';
import { Identificacion } from './especies/entities/identificacion.entity';
import { Usuario } from './especies/entities/usuario.entity';
import { Taxonomia } from './especies/entities/taxonomia.entity'; // <--- Importar
import { OtrasEspecies } from './especies/entities/otras-especies.entity'; // <--- Importar

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'viewleaf_db.sqlite',
      // ¡IMPORTANTE! Todas las entidades deben estar aquí:
      entities: [
        Especie, 
        Identificacion, 
        Usuario, 
        Taxonomia, 
        OtrasEspecies
      ],
      synchronize: true, // Esto creará las tablas automáticamente en tu SQLite
    }),
    EspeciesModule,
  ],
})
export class AppModule {}