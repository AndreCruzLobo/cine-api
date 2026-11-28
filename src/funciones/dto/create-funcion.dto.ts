import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, IsPositive } from 'class-validator';

export class CreateFuncionDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: 'El id de sala debe ser un número entero' })
  idSala: number;

  @ApiProperty({ example: 1 })
  @IsInt({ message: 'El id de película debe ser un número entero' })
  idPelicula: number;

  @ApiProperty({ example: '2026-12-05T16:00:00' })
  @IsDateString({}, { message: 'La fecha y hora deben tener formato ISO válido' })
  fechaHora: string;

  @ApiProperty({ example: 35.0 })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio debe ser un número con hasta dos decimales' },
  )
  @IsPositive({ message: 'El precio debe ser mayor que cero' })
  precio: number;
}
