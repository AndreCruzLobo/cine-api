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
import { FuncionesService } from './funciones.service.js';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly funcionesService: FuncionesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una función' })
  @ApiBody({ type: CreateFuncionDto })
  @ApiResponse({ status: 201, description: 'Función creada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'La sala o película indicada no existe' })
  create(@Body() createFuncionDto: CreateFuncionDto) {
    return this.funcionesService.create(createFuncionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las funciones con sala y película' })
  @ApiResponse({ status: 200, description: 'Lista de funciones obtenida' })
  @ApiResponse({ status: 400, description: 'La solicitud no es válida' })
  @ApiResponse({ status: 404, description: 'No se encontraron funciones' })
  findAll() {
    return this.funcionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una función con sala, película y boletos' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la función' })
  @ApiResponse({ status: 200, description: 'Función obtenida correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La función solicitada no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una función' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la función' })
  @ApiBody({ type: UpdateFuncionDto })
  @ApiResponse({ status: 200, description: 'Función actualizada correctamente' })
  @ApiResponse({ status: 400, description: 'Los datos enviados no son válidos' })
  @ApiResponse({ status: 404, description: 'La función, sala o película no existe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFuncionDto: UpdateFuncionDto,
  ) {
    return this.funcionesService.update(id, updateFuncionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una función' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador de la función' })
  @ApiResponse({ status: 200, description: 'Función eliminada correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'La función solicitada no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.remove(id);
  }
}
