import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt } from 'class-validator';

export class AsignarGenerosDto {
  @ApiProperty({ example: [1, 2], type: [Number] })
  @IsArray({ message: 'Los géneros deben enviarse como una lista de ids' })
  @IsInt({
    each: true,
    message: 'Cada id de género debe ser un número entero',
  })
  idGeneros: number[];
}
