import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SalasService } from './salas.service.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';

@ApiTags('Salas')
@Controller('salas')
export class SalasController {
  constructor(private readonly salasService: SalasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una sala' })
  @ApiBody({ type: CreateSalaDto })
  @ApiResponse({ status: 201, description: 'Sala creada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'No se encontró la sala solicitada' })
  create(@Body() createSalaDto: CreateSalaDto) {
    return this.salasService.create(createSalaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las salas' })
  @ApiResponse({ status: 200, description: 'Lista de salas obtenida' })
  @ApiResponse({ status: 400, description: 'La solicitud no es válida' })
  @ApiResponse({ status: 404, description: 'No se encontraron salas' })
  findAll() {
    return this.salasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una sala por su id, incluyendo sus funciones' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la sala' })
  @ApiResponse({ status: 200, description: 'Sala obtenida correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La sala solicitada no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.salasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una sala' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la sala' })
  @ApiBody({ type: UpdateSalaDto })
  @ApiResponse({ status: 200, description: 'Sala actualizada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'La sala solicitada no existe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSalaDto: UpdateSalaDto,
  ) {
    return this.salasService.update(id, updateSalaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una sala' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la sala' })
  @ApiResponse({ status: 200, description: 'Sala eliminada correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La sala solicitada no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.salasService.remove(id);
  }
}
