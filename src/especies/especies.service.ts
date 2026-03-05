import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especie } from './entities/especie.entity';
import { Identificacion } from './entities/identificacion.entity';
import { Taxonomia } from './entities/taxonomia.entity';
import { OtrasEspecies } from './entities/otras-especies.entity';
import { Usuario } from './entities/usuario.entity';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';
import { CreateTaxonomiaDto } from './dto/create-taxonomia.dto';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginUsuarioDto } from './dto/login-usuario.dto';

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

  // --- USUARIOS & AUTH ---

  async createUsuario(dto: CreateUsuarioDto) {
    const nuevoUsuario = this.usuarioRepository.create(dto);
    return await this.usuarioRepository.save(nuevoUsuario);
  }

  async login(dto: LoginUsuarioDto) {
    const usuario = await this.usuarioRepository.findOneBy({ 
      email: dto.email,
      clave: dto.clave 
    });

    if (!usuario) {
      // Si no se encuentra, devolvemos un objeto que la App pueda interpretar como "No Registra"
      return {
        consultarusuario: [{
          email: "No Registra",
          password: "",
          nombre: "",
          apellido_paterno: "",
          apellido_materno: "",
          id_avatar: 1
        }]
      };
    }

    return {
      consultarusuario: [{
        id_usuario: usuario.id_usuario,
        email: usuario.email,
        password: usuario.clave, // La App lo usa para el SQLite local
        nombre: usuario.nombre,
        apellido_paterno: usuario.apellido_paterno || "",
        apellido_materno: usuario.apellido_materno || "",
        id_avatar: usuario.id_avatar || 1
      }]
    };
  }

  async findByEmail(email: string) {
    return await this.usuarioRepository.findOneBy({ email });
  }

  // --- ESPECIES ---

  async findAll() {
    return await this.especiesRepository.find({ relations: ['taxonomia'] });
  }

  async findOne(id: number) {
    const especie = await this.especiesRepository.findOneBy({ id_especie: id });
    if (!especie) throw new NotFoundException(`Especie con ID ${id} no encontrada`);
    return especie;
  }

  // --- IDENTIFICACIONES (REGISTRO IIAP) ---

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

  // --- TAXONOMIA ---

  async findAllTaxonomias() {
    return await this.taxonomiaRepository.find();
  }

  async createTaxonomia(dto: CreateTaxonomiaDto) {
    const nuevaTaxonomia = this.taxonomiaRepository.create(dto);
    return await this.taxonomiaRepository.save(nuevaTaxonomia);
  }

  // --- OTRAS ESPECIES ---

  async findAllOtrasEspecies() {
    return await this.otrasEspeciesRepository.find();
  }

  async createOtrasEspecies(data: any) {
    const nueva = this.otrasEspeciesRepository.create(data);
    return await this.otrasEspeciesRepository.save(nueva);
  }
}