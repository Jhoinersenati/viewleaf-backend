import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EspeciesService } from './especies.service';

@Controller('especies')
export class EspeciesController {
  constructor(private readonly especiesService: EspeciesService) {}

  @Get()
  findAll() {
    return this.especiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.especiesService.findOne(+id);
  }

  // Hemos quitado temporalmente POST, PATCH y DELETE para que no den error
}