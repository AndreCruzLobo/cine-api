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
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly peliculasService: PeliculasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una película y asignar sus géneros' })
  @ApiBody({ type: CreatePeliculaDto })
  @ApiResponse({ status: 201, description: 'Película creada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'Uno o más géneros no existen' })
  create(@Body() createPeliculaDto: CreatePeliculaDto) {
    return this.peliculasService.create(createPeliculaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las películas con sus géneros' })
  @ApiResponse({ status: 200, description: 'Lista de películas obtenida' })
  @ApiResponse({ status: 400, description: 'La solicitud no es válida' })
  @ApiResponse({ status: 404, description: 'No se encontraron películas' })
  findAll() {
    return this.peliculasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una película con sus géneros y funciones' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la película' })
  @ApiResponse({ status: 200, description: 'Película obtenida correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La película solicitada no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar los datos de una película' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la película' })
  @ApiBody({ type: UpdatePeliculaDto })
  @ApiResponse({ status: 200, description: 'Película actualizada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'La película solicitada no existe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePeliculaDto: UpdatePeliculaDto,
  ) {
    return this.peliculasService.update(id, updatePeliculaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la película' })
  @ApiResponse({ status: 200, description: 'Película eliminada correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La película solicitada no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.remove(id);
  }

  @Post(':id/generos')
  @ApiOperation({ summary: 'Asignar géneros a una película' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la película' })
  @ApiBody({ type: AsignarGenerosDto })
  @ApiResponse({ status: 201, description: 'Géneros asignados correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'La película o uno o más géneros no existen' })
  addGeneros(
    @Param('id', ParseIntPipe) id: number,
    @Body() asignarGenerosDto: AsignarGenerosDto,
  ) {
    return this.peliculasService.addGeneros(id, asignarGenerosDto.idGeneros);
  }

  @Delete(':id/generos/:idGenero')
  @ApiOperation({ summary: 'Quitar un género de una película' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la película' })
  @ApiParam({ name: 'idGenero', example: 1, description: 'Identificador del género' })
  @ApiResponse({ status: 200, description: 'Género quitado de la película' })
  @ApiResponse({ status: 400, description: 'Los ids no son válidos' })
  @ApiResponse({ status: 404, description: 'La película o el género no existen o no están relacionados' })
  removeGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.peliculasService.removeGenero(id, idGenero);
  }
}
