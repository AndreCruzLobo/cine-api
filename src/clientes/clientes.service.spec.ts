import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { Cliente } from './entities/cliente.entity.js';
import { ClientesService } from './clientes.service.js';

describe('ClientesService', () => {
  let service: ClientesService;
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
        ClientesService,
        { provide: getRepositoryToken(Cliente), useValue: repository },
      ],
    }).compile();

    service = moduleRef.get(ClientesService);
  });

  it('soft-deletes an existing cliente', async () => {
    repository.findOneBy.mockResolvedValue({ idCliente: 3 });
    repository.softDelete.mockResolvedValue({ affected: 1 });

    await expect(service.remove(3)).resolves.toEqual({
      message: 'Cliente con id 3 eliminado correctamente',
    });
    expect(repository.softDelete).toHaveBeenCalledWith(3);
  });

  it('does not delete a cliente that does not exist', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.remove(9)).rejects.toThrow(
      'El cliente con id 9 no existe',
    );
    expect(repository.softDelete).not.toHaveBeenCalled();
  });
});
