import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateSalaDto {
  @ApiProperty({ example: 'Sala IMAX' })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @MaxLength(100, { message: 'El nombre no puede superar 100 caracteres' })
  nombre: string;

  @ApiProperty({ example: 120 })
  @IsInt({ message: 'La capacidad debe ser un número entero' })
  @Min(1, { message: 'La capacidad debe ser mayor que cero' })
  capacidad: number;

  @ApiProperty({ example: 'IMAX', enum: ['2D', '3D', 'IMAX'] })
  @IsString({ message: 'El tipo debe ser un texto' })
  @IsIn(['2D', '3D', 'IMAX'], {
    message: 'El tipo debe ser 2D, 3D o IMAX',
  })
  tipo: string;
}
