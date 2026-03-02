import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especie } from './entities/especie.entity';
import { Identificacion } from './entities/identificacion.entity';
import { Taxonomia } from './entities/taxonomia.entity';
import { OtrasEspecies } from './entities/otras-especies.entity';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';
import { CreateTaxonomiaDto } from './dto/create-taxonomia.dto'; // Asegúrate de importar tu DTO
import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';

@Injectable()
export class EspeciesService {
  constructor(
    @InjectRepository(Especie)
    private readonly especiesRepository: Repository<Especie>,
    @InjectRepository(Identificacion)
    private readonly identificacionRepository: Repository<Identificacion>,
    @InjectRepository(Taxonomia)
    private readonly taxonomiaRepository: Repository<Taxonomia>,
    @InjectRepository(OtrasEspecies)
    private readonly otrasEspeciesRepository: Repository<OtrasEspecies>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  // --- ESPECIES ---
  async findAll() {
    return await this.especiesRepository.find({ relations: ['taxonomia'] });
  }

  async findOne(id: number) {
    const especie = await this.especiesRepository.findOneBy({ id_especie: id });
    if (!especie) throw new NotFoundException(`Especie con ID ${id} no encontrada`);
    return especie;
  }

  // --- IDENTIFICACIONES (REGISTRO DE CAMPO IIAP) ---
  async createIdentificacion(dto: CreateIdentificacionDto) {
    const nueva = this.identificacionRepository.create({
      ...dto,
      especie: { id_especie: dto.id_especie_app } as any,
    });
    return await this.identificacionRepository.save(nueva);
  }

  async findAllIdentificaciones() {
    return await this.identificacionRepository.find({ relations: ['especie'] });
  }

  // --- TAXONOMIA (LA PRIMERA TABLA) ---
  async findAllTaxonomias() {
    return await this.taxonomiaRepository.find();
  }

  async createTaxonomia(dto: CreateTaxonomiaDto) {
    // Usamos el DTO directamente; TypeORM se encargará de mapear los campos
    const nuevaTaxonomia = this.taxonomiaRepository.create(dto);
    
    // Guardamos en la base de datos SQLite
    return await this.taxonomiaRepository.save(nuevaTaxonomia);
  }

  // --- OTRAS ESPECIES (LA SEGUNDA TABLA) ---
  async findAllOtrasEspecies() {
    return await this.otrasEspeciesRepository.find();
  }

  async createOtrasEspecies(data: any) {
    const nueva = this.otrasEspeciesRepository.create(data);
    return await this.otrasEspeciesRepository.save(nueva);
  }
  // REGISTRO DE USUARIO
  async createUsuario(dto: CreateUsuarioDto) {
    const nuevoUsuario = this.usuarioRepository.create(dto);
    return await this.usuarioRepository.save(nuevoUsuario);
  }

  // BUSCAR PARA LOGIN
  async findByEmail(email: string) {
    return await this.usuarioRepository.findOneBy({ email });
  }
}
