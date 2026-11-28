import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
import { Cliente } from './entities/cliente.entity.js';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
  ) {}

  create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    return this.clientesRepository.save(
      this.clientesRepository.create(createClienteDto),
    );
  }

  findAll(): Promise<Cliente[]> {
    return this.clientesRepository.find();
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clientesRepository.findOne({
      where: { idCliente: id },
      relations: { boletos: { funcion: true } },
    });

    if (!cliente) {
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    }

    return cliente;
  }

  async update(
    id: number,
    updateClienteDto: UpdateClienteDto,
  ): Promise<Cliente> {
    const cliente = await this.findExisting(id);
    return this.clientesRepository.save(
      this.clientesRepository.merge(cliente, updateClienteDto),
    );
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findExisting(id);
    await this.clientesRepository.softDelete(id);

    return { message: `Cliente con id ${id} eliminado correctamente` };
  }

  private async findExisting(id: number): Promise<Cliente> {
    const cliente = await this.clientesRepository.findOneBy({ idCliente: id });
    if (!cliente) {
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    }
    return cliente;
  }
}
