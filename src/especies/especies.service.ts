import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especie } from './entities/especie.entity'; // Asegúrate que la ruta sea correcta

@Injectable()
export class EspeciesService {
  constructor(
    @InjectRepository(Especie)
    private especiesRepository: Repository<Especie>,
  ) {}

  // Ahora este método sí buscará en SQLite
  findAll() {
    return this.especiesRepository.find();
  }

  findOne(id: number) {
    return this.especiesRepository.findOneBy({ id_especie: id });
  }

  // Los demás métodos (create, update, remove) los podemos implementar luego
}