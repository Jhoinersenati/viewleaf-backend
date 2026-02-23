import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Especie } from './especies/entities/especie.entity';
import { EspeciesModule } from './especies/especies.module'; // <--- Agrega esta importación

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'viewleaf_db.sqlite',
      entities: [Especie],
      synchronize: true, 
    }),
    EspeciesModule, // <--- Agrega esta línea aquí
  ],
})
export class AppModule {}