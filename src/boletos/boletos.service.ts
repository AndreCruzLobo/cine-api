import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Boleto } from './entities/boleto.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
import { Funcion } from '../funciones/entities/funcion.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletosRepository: Repository<Boleto>,
    @InjectRepository(Funcion)
    private readonly funcionesRepository: Repository<Funcion>,
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
  ) {}

  async create(createBoletoDto: CreateBoletoDto): Promise<Boleto> {
    const funcion = await this.funcionesRepository.findOne({
      where: { idFuncion: createBoletoDto.idFuncion },
      relations: { sala: true },
    });
    if (!funcion) {
      throw new NotFoundException(
        `La función con id ${createBoletoDto.idFuncion} no existe`,
      );
    }

    const cliente = await this.clientesRepository.findOneBy({
      idCliente: createBoletoDto.idCliente,
    });
    if (!cliente) {
      throw new NotFoundException(
        `El cliente con id ${createBoletoDto.idCliente} no existe`,
      );
    }

    this.validateSeat(createBoletoDto.numeroAsiento, funcion);
    await this.ensureSeatAvailable(
      funcion.idFuncion,
      createBoletoDto.numeroAsiento,
    );

    const boleto = this.boletosRepository.create({
      numeroAsiento: createBoletoDto.numeroAsiento,
      precioPagado: createBoletoDto.precioPagado ?? funcion.precio,
      funcion,
      cliente,
    });
    return this.boletosRepository.save(boleto);
  }

  findAll(): Promise<Boleto[]> {
    return this.boletosRepository.find();
  }

  async findOne(id: number): Promise<Boleto> {
    const boleto = await this.boletosRepository.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true },
    });

    if (!boleto) {
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    }

    return boleto;
  }

  async update(
    id: number,
    updateBoletoDto: UpdateBoletoDto,
  ): Promise<Boleto> {
    const boleto = await this.boletosRepository.findOne({
      where: { idBoleto: id },
      relations: { funcion: { sala: true } },
    });

    if (!boleto) {
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    }

    if (updateBoletoDto.numeroAsiento !== undefined) {
      this.validateSeat(updateBoletoDto.numeroAsiento, boleto.funcion);
      await this.ensureSeatAvailable(
        boleto.funcion.idFuncion,
        updateBoletoDto.numeroAsiento,
        id,
      );
      boleto.numeroAsiento = updateBoletoDto.numeroAsiento;
    }

    if (updateBoletoDto.precioPagado !== undefined) {
      boleto.precioPagado = updateBoletoDto.precioPagado;
    }

    return this.boletosRepository.save(boleto);
  }

  async remove(id: number): Promise<{ message: string }> {
    const boleto = await this.boletosRepository.findOneBy({ idBoleto: id });
    if (!boleto) {
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    }

    await this.boletosRepository.softDelete(id);
    return { message: `Boleto con id ${id} anulado correctamente` };
  }

  private validateSeat(numeroAsiento: number, funcion: Funcion): void {
    const sala = funcion?.sala;
    if (!sala) {
      throw new NotFoundException(
        `La sala de la función con id ${funcion?.idFuncion ?? 'desconocido'} no existe`,
      );
    }

    if (
      numeroAsiento < 1 ||
      numeroAsiento > sala.capacidad
    ) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} no es válido: la sala '${sala.nombre}' tiene capacidad para ${sala.capacidad} asientos`,
      );
    }
  }

  private async ensureSeatAvailable(
    idFuncion: number,
    numeroAsiento: number,
    excludingBoletoId?: number,
  ): Promise<void> {
    const where =
      excludingBoletoId === undefined
        ? { funcion: { idFuncion }, numeroAsiento }
        : {
            funcion: { idFuncion },
            numeroAsiento,
            idBoleto: Not(excludingBoletoId),
          };

    const boletoOcupado = await this.boletosRepository.findOne({ where });
    if (boletoOcupado) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya está ocupado para la función ${idFuncion}`,
      );
    }
  }
}
