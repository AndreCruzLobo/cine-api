import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { Genero } from './entities/genero.entity.js';
import { GenerosService } from './generos.service.js';

describe('GenerosService', () => {
  let service: GenerosService;
  let repository: {
    findOneBy: ReturnType<typeof vi.fn>;
    softDelete: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    repository = {
      findOneBy: vi.fn(),
      softDelete: vi.fn(),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        GenerosService,
        { provide: getRepositoryToken(Genero), useValue: repository },
      ],
    }).compile();

    service = moduleRef.get(GenerosService);
  });

  it('soft-deletes an existing genero', async () => {
    repository.findOneBy.mockResolvedValue({ idGenero: 3 });
    repository.softDelete.mockResolvedValue({ affected: 1 });

    await expect(service.remove(3)).resolves.toEqual({
      message: 'Género con id 3 eliminado correctamente',
    });
    expect(repository.softDelete).toHaveBeenCalledWith(3);
  });

  it('does not delete a genero that does not exist', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.remove(9)).rejects.toThrow(
      'El género con id 9 no existe',
    );
    expect(repository.softDelete).not.toHaveBeenCalled();
  });
});
