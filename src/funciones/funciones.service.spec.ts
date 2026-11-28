import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { Funcion } from './entities/funcion.entity.js';
import { FuncionesService } from './funciones.service.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';

describe('FuncionesService', () => {
  let service: FuncionesService;
  let funcionesRepository: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let salasRepository: {
    findOneBy: ReturnType<typeof vi.fn>;
  };
  let peliculasRepository: {
    findOneBy: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    funcionesRepository = {
      create: vi.fn(),
      save: vi.fn(),
    };
    salasRepository = { findOneBy: vi.fn() };
    peliculasRepository = { findOneBy: vi.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [
        FuncionesService,
        {
          provide: getRepositoryToken(Funcion),
          useValue: funcionesRepository,
        },
        { provide: getRepositoryToken(Sala), useValue: salasRepository },
        {
          provide: getRepositoryToken(Pelicula),
          useValue: peliculasRepository,
        },
      ],
    }).compile();

    service = moduleRef.get(FuncionesService);
  });

  it('rejects creation when the sala does not exist', async () => {
    const dto: CreateFuncionDto = {
      idSala: 99,
      idPelicula: 1,
      fechaHora: '2026-12-05T16:00:00',
      precio: 35,
    };
    salasRepository.findOneBy.mockResolvedValue(null);

    await expect(service.create(dto)).rejects.toThrow(
      'La sala con id 99 no existe',
    );
    expect(funcionesRepository.save).not.toHaveBeenCalled();
  });

  it('rejects creation when the pelicula does not exist', async () => {
    const dto: CreateFuncionDto = {
      idSala: 1,
      idPelicula: 99,
      fechaHora: '2026-12-05T16:00:00',
      precio: 35,
    };
    salasRepository.findOneBy.mockResolvedValue({ idSala: 1 });
    peliculasRepository.findOneBy.mockResolvedValue(null);

    await expect(service.create(dto)).rejects.toThrow(
      'La película con id 99 no existe',
    );
    expect(funcionesRepository.save).not.toHaveBeenCalled();
  });
});
