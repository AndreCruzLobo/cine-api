import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { Sala } from './entities/sala.entity.js';
import { SalasService } from './salas.service.js';

describe('SalasService', () => {
  let service: SalasService;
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
        SalasService,
        { provide: getRepositoryToken(Sala), useValue: repository },
      ],
    }).compile();

    service = moduleRef.get(SalasService);
  });

  it('soft-deletes an existing sala', async () => {
    repository.findOneBy.mockResolvedValue({ idSala: 3 });
    repository.softDelete.mockResolvedValue({ affected: 1 });

    await expect(service.remove(3)).resolves.toEqual({
      message: 'Sala con id 3 eliminada correctamente',
    });
    expect(repository.softDelete).toHaveBeenCalledWith(3);
  });

  it('does not delete a sala that does not exist', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.remove(9)).rejects.toThrow(
      'La sala con id 9 no existe',
    );
    expect(repository.softDelete).not.toHaveBeenCalled();
  });
});
