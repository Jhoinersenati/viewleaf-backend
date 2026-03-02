import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { EspeciesService } from './especies.service';
import { CreateIdentificacionDto } from './dto/create-identificacion.dto';

@Controller('especies')
export class EspeciesController {
  constructor(private readonly especiesService: EspeciesService) {}

  // 1. Obtener todas las especies (para el listado en Kotlin)
  @Get()
  findAll() {
    return this.especiesService.findAll();
  }

  // 2. Obtener una especie específica por ID
 @Get(':id')
  findOne(@Param('id') id: string) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return { message: "El ID proporcionado no es un número válido" };
    }
    return this.especiesService.findOne(numericId);
  }

  // 3. Registrar una nueva identificación (Envío desde la App móvil)
  @Post('registrar-identificacion')
  createIdentificacion(@Body() createIdentificacionDto: CreateIdentificacionDto) {
    return this.especiesService.createIdentificacion(createIdentificacionDto);
  }

  // 4. Ver historial de identificaciones (Opcional)
  @Get('historial/identificaciones')
  findAllIdentificaciones() {
    return this.especiesService.findAllIdentificaciones();
  }
}