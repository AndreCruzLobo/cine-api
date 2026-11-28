import { OmitType, PartialType } from '@nestjs/swagger';
import { CreatePeliculaDto } from './create-pelicula.dto.js';

export class UpdatePeliculaDto extends PartialType(
  OmitType(CreatePeliculaDto, ['idGeneros'] as const),
  { skipNullProperties: false },
) {}
