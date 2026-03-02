import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especie } from './entities/especie.entity';
import { Identificacion } from './entities/identificacion.entity';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';

@Injectable()
export class EspeciesService {
  constructor(
    @InjectRepository(Especie)
    private readonly especiesRepository: Repository<Especie>,
    
    @InjectRepository(Identificacion)
    private readonly identificacionRepository: Repository<Identificacion>,
  ) {}

  // 1. Obtener todas las especies (para el listado de la app)
  async findAll(): Promise<Especie[]> {
    return await this.especiesRepository.find();
  }

  // 2. Buscar una especie por su ID
  async findOne(id: number): Promise<Especie> {
    const especie = await this.especiesRepository.findOneBy({ id_especie: id });
    if (!especie) {
      throw new NotFoundException(`La especie con ID ${id} no existe`);
    }
    return especie;
  }

  // 3. REGISTRAR IDENTIFICACIÓN (El método que faltaba)
  async createIdentificacion(dto: CreateIdentificacionDto) {
    // Creamos la instancia con los datos del DTO
    const nuevaIdentificacion = this.identificacionRepository.create({
      ...dto,
      // Asignamos el ID de la especie para la relación en la base de datos
      especie: { id_especie: dto.id_especie_app } as any,
    });

    // Guardamos en la tabla Identificacion de viewleaf_db.sqlite
    return await this.identificacionRepository.save(nuevaIdentificacion);
  }

  // 4. Obtener el historial de identificaciones (opcional para la app)
  async findAllIdentificaciones() {
    return await this.identificacionRepository.find({
      relations: ['especie'], // Esto traerá también los datos de la planta asociada
    });
  }
}