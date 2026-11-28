import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { Genero } from '../generos/entities/genero.entity.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { Pelicula } from './entities/pelicula.entity.js';
import { PeliculasService } from './peliculas.service.js';

describe('PeliculasService', () => {
  let service: PeliculasService;
  let peliculasRepository: {
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let generosRepository: {
    findBy: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    peliculasRepository = {
      findOne: vi.fn(),
      create: vi.fn((pelicula) => pelicula),
      save: vi.fn(async (pelicula) => pelicula),
    };
    generosRepository = {
      findBy: vi.fn(),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        PeliculasService,
        {
          provide: getRepositoryToken(Pelicula),
          useValue: peliculasRepository,
        },
        { provide: getRepositoryToken(Genero), useValue: generosRepository },
      ],
    }).compile();

    service = moduleRef.get(PeliculasService);
  });

  it('adds genres without removing or duplicating existing assignments', async () => {
    const pelicula = { idPelicula: 1, generos: [{ idGenero: 1 }] };
    peliculasRepository.findOne.mockResolvedValue(pelicula);
    generosRepository.findBy.mockResolvedValue([
      { idGenero: 1 },
      { idGenero: 2 },
    ]);

    const resultado = await service.addGeneros(1, [1, 2, 2]);

    expect(resultado.generos.map((genero) => genero.idGenero)).toEqual([1, 2]);
    expect(peliculasRepository.save).toHaveBeenCalledWith(pelicula);
  });

  it('rejects creation when some genre ids do not exist', async () => {
    const dto: CreatePeliculaDto = {
      titulo: 'Prueba',
      sinopsis: 'Sinopsis de prueba',
      duracionMin: 90,
      clasificacion: 'ATP',
      idGeneros: [2, 3],
    };
    generosRepository.findBy.mockResolvedValue([{ idGenero: 2 }]);

    await expect(service.create(dto)).rejects.toThrow(
      'No existen los géneros con id: 3',
    );
    expect(peliculasRepository.save).not.toHaveBeenCalled();
  });
});
