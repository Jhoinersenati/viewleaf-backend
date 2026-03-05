import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { EspeciesService } from './especies.service';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';
import { CreateTaxonomiaDto } from './dto/create-taxonomia.dto';
import { CreateOtrasEspeciesDto } from './dto/create-otras-especies.dto';
import { CreateUsuarioDto } from './dto/create-usuario.dto'; // <--- IMPORTACIÓN NECESARIA
import { LoginUsuarioDto } from './dto/login-usuario.dto';

@Controller('especies')
export class EspeciesController {
  constructor(private readonly especiesService: EspeciesService) {}

  // --- ESPECIES ---
  @Get()
  findAll() {
    return this.especiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return { message: "El ID proporcionado no es un número válido" };
    }
    return this.especiesService.findOne(numericId);
  }

  // --- IDENTIFICACIONES ---
  @Post('registrar-identificacion')
  createIdentificacion(@Body() createIdentificacionDto: CreateIdentificacionDto) {
    return this.especiesService.createIdentificacion(createIdentificacionDto);
  }

  @Get('historial/identificaciones')
  findAllIdentificaciones() {
    return this.especiesService.findAllIdentificaciones();
  }

  // --- TAXONOMIA ---
  @Get('taxonomias')
  getTaxonomias() {
    return this.especiesService.findAllTaxonomias();
  }

  @Post('taxonomia')
  createTax(@Body() createTaxonomiaDto: CreateTaxonomiaDto) {
    return this.especiesService.createTaxonomia(createTaxonomiaDto);
  }

  // --- OTRAS ESPECIES ---
  @Get('otras-especies')
  getOtrasEspecies() {
    return this.especiesService.findAllOtrasEspecies();
  }

  @Post('otras-especies')
  createOtras(@Body() createOtrasEspeciesDto: CreateOtrasEspeciesDto) {
    return this.especiesService.createOtrasEspecies(createOtrasEspeciesDto);
  }

  // --- USUARIOS (REGISTRO Y LOGIN COMPATIBLE CON APP) ---
  @Post('usuario')
  @Post('wsJSONRegistroUsuario') // Alias para compatibilidad
  registrarUsuario(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.especiesService.createUsuario(createUsuarioDto);
  }

  @Post('login') 
  @Post('getUsuarioEmail') // Alias para compatibilidad con app_wsReadUsuario
  login(@Body() loginDto: LoginUsuarioDto) {
    return this.especiesService.login(loginDto);
  }
}