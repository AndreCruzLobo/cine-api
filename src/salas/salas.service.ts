import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';
import { Sala } from './entities/sala.entity.js';

@Injectable()
export class SalasService {
  constructor(
    @InjectRepository(Sala)
    private readonly salasRepository: Repository<Sala>,
  ) {}

  create(createSalaDto: CreateSalaDto): Promise<Sala> {
    return this.salasRepository.save(this.salasRepository.create(createSalaDto));
  }

  findAll(): Promise<Sala[]> {
    return this.salasRepository.find();
  }

  async findOne(id: number): Promise<Sala> {
    const sala = await this.salasRepository.findOne({
      where: { idSala: id },
      relations: { funciones: true },
    });

    if (!sala) {
      throw new NotFoundException(`La sala con id ${id} no existe`);
    }

    return sala;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto): Promise<Sala> {
    const sala = await this.findExisting(id);
    return this.salasRepository.save(
      this.salasRepository.merge(sala, updateSalaDto),
    );
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findExisting(id);
    await this.salasRepository.softDelete(id);

    return { message: `Sala con id ${id} eliminada correctamente` };
  }

  private async findExisting(id: number): Promise<Sala> {
    const sala = await this.salasRepository.findOneBy({ idSala: id });
    if (!sala) {
      throw new NotFoundException(`La sala con id ${id} no existe`);
    }
    return sala;
  }
}
