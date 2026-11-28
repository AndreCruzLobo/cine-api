import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';
import { Genero } from './entities/genero.entity.js';

@Injectable()
export class GenerosService {
  constructor(
    @InjectRepository(Genero)
    private readonly generosRepository: Repository<Genero>,
  ) {}

  create(createGeneroDto: CreateGeneroDto): Promise<Genero> {
    return this.generosRepository.save(
      this.generosRepository.create(createGeneroDto),
    );
  }

  findAll(): Promise<Genero[]> {
    return this.generosRepository.find();
  }

  async findOne(id: number): Promise<Genero> {
    const genero = await this.generosRepository.findOne({
      where: { idGenero: id },
      relations: { peliculas: true },
    });

    if (!genero) {
      throw new NotFoundException(`El género con id ${id} no existe`);
    }

    return genero;
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto): Promise<Genero> {
    const genero = await this.findExisting(id);
    return this.generosRepository.save(
      this.generosRepository.merge(genero, updateGeneroDto),
    );
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findExisting(id);
    await this.generosRepository.softDelete(id);

    return { message: `Género con id ${id} eliminado correctamente` };
  }

  private async findExisting(id: number): Promise<Genero> {
    const genero = await this.generosRepository.findOneBy({ idGenero: id });
    if (!genero) {
      throw new NotFoundException(`El género con id ${id} no existe`);
    }
    return genero;
  }
}
