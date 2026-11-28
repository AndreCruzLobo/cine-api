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
import { GenerosService } from './generos.service.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';

@ApiTags('Géneros')
@Controller('generos')
export class GenerosController {
  constructor(private readonly generosService: GenerosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un género' })
  @ApiBody({ type: CreateGeneroDto })
  @ApiResponse({ status: 201, description: 'Género creado correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'No se encontró el género solicitado' })
  create(@Body() createGeneroDto: CreateGeneroDto) {
    return this.generosService.create(createGeneroDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los géneros' })
  @ApiResponse({ status: 200, description: 'Lista de géneros obtenida' })
  @ApiResponse({ status: 400, description: 'La solicitud no es válida' })
  @ApiResponse({ status: 404, description: 'No se encontraron géneros' })
  findAll() {
    return this.generosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un género por su id, incluyendo sus películas' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del género' })
  @ApiResponse({ status: 200, description: 'Género obtenido correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'El género solicitado no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del género' })
  @ApiBody({ type: UpdateGeneroDto })
  @ApiResponse({ status: 200, description: 'Género actualizado correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'El género solicitado no existe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGeneroDto: UpdateGeneroDto,
  ) {
    return this.generosService.update(id, updateGeneroDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un género' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del género' })
  @ApiResponse({ status: 200, description: 'Género eliminado correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'El género solicitado no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.remove(id);
  }
}
