import { PartialType, PickType } from '@nestjs/swagger';
import { CreateBoletoDto } from './create-boleto.dto.js';

export class UpdateBoletoDto extends PartialType(
  PickType(CreateBoletoDto, ['numeroAsiento', 'precioPagado'] as const),
  { skipNullProperties: false },
) {}
