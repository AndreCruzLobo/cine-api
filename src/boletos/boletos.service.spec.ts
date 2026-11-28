import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { Not } from 'typeorm';
import { vi } from 'vitest';
import { Cliente } from '../clientes/entities/cliente.entity.js';
import { Funcion } from '../funciones/entities/funcion.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { Boleto } from './entities/boleto.entity.js';
import { BoletosService } from './boletos.service.js';

describe('BoletosService', () => {
  let service: BoletosService;
  let boletosRepository: {
    findOne: ReturnType<typeof vi.fn>;
    findOneBy: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    softDelete: ReturnType<typeof vi.fn>;
  };
  let funcionesRepository: {
    findOne: ReturnType<typeof vi.fn>;
  };
  let clientesRepository: {
    findOneBy: ReturnType<typeof vi.fn>;
  };

  const funcion = {
    idFuncion: 3,
    precio: 35,
    sala: { nombre: 'Sala 1', capacidad: 80 },
  };
  const cliente = { idCliente: 4 };

  beforeEach(async () => {
    boletosRepository = {
      findOne: vi.fn(),
      findOneBy: vi.fn(),
      create: vi.fn((boleto) => boleto),
      save: vi.fn(async (boleto) => boleto),
      softDelete: vi.fn(),
    };
    funcionesRepository = { findOne: vi.fn() };
    clientesRepository = { findOneBy: vi.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [
        BoletosService,
        {
          provide: getRepositoryToken(Boleto),
          useValue: boletosRepository,
        },
        {
          provide: getRepositoryToken(Funcion),
          useValue: funcionesRepository,
        },
        {
          provide: getRepositoryToken(Cliente),
          useValue: clientesRepository,
        },
      ],
    }).compile();

    service = moduleRef.get(BoletosService);
  });

  const createDto = (overrides: Partial<CreateBoletoDto> = {}): CreateBoletoDto => ({
    idFuncion: 3,
    idCliente: 4,
    numeroAsiento: 12,
    ...overrides,
  });

  function mockValidReferences(): void {
    funcionesRepository.findOne.mockResolvedValue(funcion);
    clientesRepository.findOneBy.mockResolvedValue(cliente);
  }

  it('loads the sala relation and uses the function price when no price is sent', async () => {
    mockValidReferences();
    boletosRepository.findOne.mockResolvedValue(null);

    await service.create(createDto());

    expect(funcionesRepository.findOne).toHaveBeenCalledWith({
      where: { idFuncion: 3 },
      relations: { sala: true },
    });
    expect(boletosRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        numeroAsiento: 12,
        precioPagado: 35,
        funcion,
        cliente,
      }),
    );
  });

  it('throws NotFoundException when the function does not exist', async () => {
    funcionesRepository.findOne.mockResolvedValue(null);

    await expect(service.create(createDto())).rejects.toThrow(
      'La función con id 3 no existe',
    );
    expect(clientesRepository.findOneBy).not.toHaveBeenCalled();
  });

  it('throws NotFoundException when the client does not exist', async () => {
    funcionesRepository.findOne.mockResolvedValue(funcion);
    clientesRepository.findOneBy.mockResolvedValue(null);

    await expect(service.create(createDto())).rejects.toThrow(
      'El cliente con id 4 no existe',
    );
  });

  it('rejects seats outside the room capacity', async () => {
    mockValidReferences();

    await expect(
      service.create(createDto({ numeroAsiento: 150 })),
    ).rejects.toThrow(
      "El asiento 150 no es válido: la sala 'Sala 1' tiene capacidad para 80 asientos",
    );
    expect(boletosRepository.findOne).not.toHaveBeenCalled();
  });

  it('rejects an already occupied seat', async () => {
    mockValidReferences();
    boletosRepository.findOne.mockResolvedValue({ idBoleto: 8 });

    await expect(service.create(createDto())).rejects.toThrow(
      'El asiento 12 ya está ocupado para la función 3',
    );
  });

  it('excludes the current ticket when checking a changed seat', async () => {
    const boleto = {
      idBoleto: 8,
      numeroAsiento: 12,
      precioPagado: 35,
      funcion,
    };
    boletosRepository.findOne
      .mockResolvedValueOnce(boleto)
      .mockResolvedValueOnce(null);

    await service.update(8, { numeroAsiento: 12 });

    expect(boletosRepository.findOne).toHaveBeenNthCalledWith(2, {
      where: {
        funcion: { idFuncion: 3 },
        numeroAsiento: 12,
        idBoleto: Not(8),
      },
    });
  });

  it('does not revalidate the seat when only the paid price changes', async () => {
    const boleto = {
      idBoleto: 8,
      numeroAsiento: 12,
      precioPagado: 35,
      funcion,
    };
    boletosRepository.findOne.mockResolvedValue(boleto);

    await service.update(8, { precioPagado: 40 });

    expect(boletosRepository.findOne).toHaveBeenCalledTimes(1);
    expect(boletosRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({ precioPagado: 40 }),
    );
  });

  it('soft-deletes an existing ticket', async () => {
    boletosRepository.findOneBy.mockResolvedValue({ idBoleto: 8 });

    await expect(service.remove(8)).resolves.toEqual({
      message: 'Boleto con id 8 anulado correctamente',
    });
    expect(boletosRepository.softDelete).toHaveBeenCalledWith(8);
  });

  it('does not delete a ticket that does not exist', async () => {
    boletosRepository.findOneBy.mockResolvedValue(null);

    await expect(service.remove(9)).rejects.toThrow(
      'El boleto con id 9 no existe',
    );
    expect(boletosRepository.softDelete).not.toHaveBeenCalled();
  });
});
