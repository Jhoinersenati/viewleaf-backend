import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { EspeciesService } from './especies.service';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';
import { CreateTaxonomiaDto } from './dto/create-taxonomia.dto'; // <--- Importación clave
import { CreateOtrasEspeciesDto } from './dto/create-otras-especies.dto';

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

  // --- TAXONOMIA (LA PRIMERA) ---
  @Get('taxonomias')
  getTaxonomias() {
    return this.especiesService.findAllTaxonomias();
  }

  @Post('taxonomia')
  // Usamos el DTO en lugar de 'any' para capturar los datos correctamente
  createTax(@Body() createTaxonomiaDto: CreateTaxonomiaDto) {
    return this.especiesService.createTaxonomia(createTaxonomiaDto);
  }

  // --- OTRAS ESPECIES (LA SEGUNDA) ---
  @Get('otras-especies')
  getOtrasEspecies() {
    return this.especiesService.findAllOtrasEspecies();
  }

  @Post('otras-especies')
  // También puedes crear un DTO para OtrasEspecies para mayor seguridad
  createOtras(@Body() data: any) {
    return this.especiesService.createOtrasEspecies(data);
  }
  
}