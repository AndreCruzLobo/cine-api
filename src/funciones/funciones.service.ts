import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';
import { Funcion } from './entities/funcion.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionesRepository: Repository<Funcion>,
    @InjectRepository(Sala)
    private readonly salasRepository: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculasRepository: Repository<Pelicula>,
  ) {}

  async create(createFuncionDto: CreateFuncionDto): Promise<Funcion> {
    const sala = await this.findSalaOrFail(createFuncionDto.idSala);
    const pelicula = await this.findPeliculaOrFail(createFuncionDto.idPelicula);
    const funcion = this.funcionesRepository.create({
      fechaHora: new Date(createFuncionDto.fechaHora),
      precio: createFuncionDto.precio,
      sala,
      pelicula,
    });

    return this.funcionesRepository.save(funcion);
  }

  findAll(): Promise<Funcion[]> {
    return this.funcionesRepository.find({
      relations: { sala: true, pelicula: true },
    });
  }

  async findOne(id: number): Promise<Funcion> {
    const funcion = await this.funcionesRepository.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: true },
    });

    if (!funcion) {
      throw new NotFoundException(`La función con id ${id} no existe`);
    }

    return funcion;
  }

  async update(
    id: number,
    updateFuncionDto: UpdateFuncionDto,
  ): Promise<Funcion> {
    const funcion = await this.findExisting(id);

    if (updateFuncionDto.idSala !== undefined) {
      funcion.sala = await this.findSalaOrFail(updateFuncionDto.idSala);
    }
    if (updateFuncionDto.idPelicula !== undefined) {
      funcion.pelicula = await this.findPeliculaOrFail(
        updateFuncionDto.idPelicula,
      );
    }
    if (updateFuncionDto.fechaHora !== undefined) {
      funcion.fechaHora = new Date(updateFuncionDto.fechaHora);
    }
    if (updateFuncionDto.precio !== undefined) {
      funcion.precio = updateFuncionDto.precio;
    }

    return this.funcionesRepository.save(funcion);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findExisting(id);
    await this.funcionesRepository.softDelete(id);

    return { message: `Función con id ${id} eliminada correctamente` };
  }

  private async findExisting(id: number): Promise<Funcion> {
    const funcion = await this.funcionesRepository.findOneBy({
      idFuncion: id,
    });
    if (!funcion) {
      throw new NotFoundException(`La función con id ${id} no existe`);
    }
    return funcion;
  }

  private async findSalaOrFail(idSala: number): Promise<Sala> {
    const sala = await this.salasRepository.findOneBy({ idSala });
    if (!sala) {
      throw new NotFoundException(`La sala con id ${idSala} no existe`);
    }
    return sala;
  }

  private async findPeliculaOrFail(idPelicula: number): Promise<Pelicula> {
    const pelicula = await this.peliculasRepository.findOneBy({ idPelicula });
    if (!pelicula) {
      throw new NotFoundException(
        `La película con id ${idPelicula} no existe`,
      );
    }
    return pelicula;
  }
}
