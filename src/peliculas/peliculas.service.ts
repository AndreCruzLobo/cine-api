import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculasRepository: Repository<Pelicula>,
    @InjectRepository(Genero)
    private readonly generosRepository: Repository<Genero>,
  ) {}

  async create(createPeliculaDto: CreatePeliculaDto): Promise<Pelicula> {
    const { idGeneros = [], ...datosPelicula } = createPeliculaDto;
    const generos = await this.findGenerosOrFail(idGeneros ?? []);
    const pelicula = this.peliculasRepository.create({
      ...datosPelicula,
      generos,
    });

    return this.peliculasRepository.save(pelicula);
  }

  findAll(): Promise<Pelicula[]> {
    return this.peliculasRepository.find({
      relations: { generos: true },
    });
  }

  async findOne(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculasRepository.findOne({
      where: { idPelicula: id },
      relations: { generos: true, funciones: true },
    });

    if (!pelicula) {
      throw new NotFoundException(`La película con id ${id} no existe`);
    }

    return pelicula;
  }

  async update(
    id: number,
    updatePeliculaDto: UpdatePeliculaDto,
  ): Promise<Pelicula> {
    const pelicula = await this.findExisting(id);
    return this.peliculasRepository.save(
      this.peliculasRepository.merge(pelicula, updatePeliculaDto),
    );
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findExisting(id);
    await this.peliculasRepository.softDelete(id);

    return { message: `Película con id ${id} eliminada correctamente` };
  }

  async addGeneros(id: number, idGeneros: number[]): Promise<Pelicula> {
    const pelicula = await this.peliculasRepository.findOne({
      where: { idPelicula: id },
      relations: { generos: true },
    });

    if (!pelicula) {
      throw new NotFoundException(`La película con id ${id} no existe`);
    }

    const nuevosGeneros = await this.findGenerosOrFail(idGeneros);
    const generosUnicos = new Map<number, Genero>();

    for (const genero of [...pelicula.generos, ...nuevosGeneros]) {
      generosUnicos.set(genero.idGenero, genero);
    }

    pelicula.generos = [...generosUnicos.values()];
    return this.peliculasRepository.save(pelicula);
  }

  async removeGenero(id: number, idGenero: number): Promise<Pelicula> {
    const pelicula = await this.peliculasRepository.findOne({
      where: { idPelicula: id },
      relations: { generos: true },
    });

    if (!pelicula) {
      throw new NotFoundException(`La película con id ${id} no existe`);
    }

    const genero = await this.generosRepository.findOneBy({ idGenero });
    if (!genero) {
      throw new NotFoundException(`El género con id ${idGenero} no existe`);
    }

    if (!pelicula.generos.some((generoAsignado) => generoAsignado.idGenero === idGenero)) {
      throw new NotFoundException(
        `La película con id ${id} no tiene asignado el género con id ${idGenero}`,
      );
    }

    pelicula.generos = pelicula.generos.filter(
      (generoAsignado) => generoAsignado.idGenero !== idGenero,
    );
    return this.peliculasRepository.save(pelicula);
  }

  private async findExisting(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculasRepository.findOneBy({
      idPelicula: id,
    });
    if (!pelicula) {
      throw new NotFoundException(`La película con id ${id} no existe`);
    }
    return pelicula;
  }

  private async findGenerosOrFail(idGeneros: number[]): Promise<Genero[]> {
    const idsUnicos = [...new Set(idGeneros)];
    if (idsUnicos.length === 0) {
      return [];
    }

    const generos = await this.generosRepository.findBy({
      idGenero: In(idsUnicos),
    });
    const idsEncontrados = new Set(generos.map((genero) => genero.idGenero));
    const idsFaltantes = idsUnicos.filter((id) => !idsEncontrados.has(id));

    if (idsFaltantes.length > 0) {
      throw new NotFoundException(
        `No existen los géneros con id: ${idsFaltantes.join(', ')}`,
      );
    }

    return generos;
  }
}
