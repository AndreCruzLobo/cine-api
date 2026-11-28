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
import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly boletosService: BoletosService) {}

  @Post()
  @ApiOperation({
    summary: 'Vender un boleto',
    description:
      'Valida que la función y el cliente existan, que el asiento esté entre 1 y la capacidad de la sala y que no esté ocupado en esa función. Si se omite precioPagado, se usa el precio de la función.',
  })
  @ApiBody({ type: CreateBoletoDto })
  @ApiResponse({ status: 201, description: 'Boleto creado correctamente' })
  @ApiResponse({
    status: 400,
    description: 'El asiento no es válido, está ocupado o los datos son incorrectos',
  })
  @ApiResponse({
    status: 404,
    description: 'La función o el cliente no existen',
  })
  create(@Body() createBoletoDto: CreateBoletoDto) {
    return this.boletosService.create(createBoletoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los boletos' })
  @ApiResponse({ status: 200, description: 'Lista de boletos obtenida' })
  @ApiResponse({ status: 400, description: 'La solicitud no es válida' })
  @ApiResponse({ status: 404, description: 'No se encontraron boletos' })
  findAll() {
    return this.boletosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un boleto con su función y cliente' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del boleto' })
  @ApiResponse({ status: 200, description: 'Boleto obtenido correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'El boleto solicitado no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar el asiento o precio pagado de un boleto' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del boleto' })
  @ApiBody({ type: UpdateBoletoDto })
  @ApiResponse({ status: 200, description: 'Boleto actualizado correctamente' })
  @ApiResponse({
    status: 400,
    description: 'El asiento no es válido, está ocupado o los datos son incorrectos',
  })
  @ApiResponse({ status: 404, description: 'El boleto solicitado no existe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBoletoDto: UpdateBoletoDto,
  ) {
    return this.boletosService.update(id, updateBoletoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Anular un boleto' })
  @ApiParam({ name: 'id', example: 1, description: 'Identificador del boleto' })
  @ApiResponse({ status: 200, description: 'Boleto anulado correctamente' })
  @ApiResponse({ status: 400, description: 'El id no es válido' })
  @ApiResponse({ status: 404, description: 'El boleto solicitado no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.remove(id);
  }
}
