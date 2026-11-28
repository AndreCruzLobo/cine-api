import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsNotEmpty, IsString, MaxLength, Min, IsOptional } from 'class-validator';

export class CreatePeliculaDto {
  @ApiProperty({ example: 'Horizonte Final' })
  @IsString({ message: 'El título debe ser un texto' })
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  @MaxLength(150, { message: 'El título no puede superar 150 caracteres' })
  titulo: string;

  @ApiProperty({
    example: 'Una tripulación descubre una señal imposible en el espacio.',
  })
  @IsString({ message: 'La sinopsis debe ser un texto' })
  @IsNotEmpty({ message: 'La sinopsis no puede estar vacía' })
  sinopsis: string;

  @ApiProperty({ example: 128 })
  @IsInt({ message: 'La duración debe ser un número entero' })
  @Min(1, { message: 'La duración debe ser mayor que cero' })
  duracionMin: number;

  @ApiProperty({ example: '+13', enum: ['ATP', '+13', '+18'] })
  @IsString({ message: 'La clasificación debe ser un texto' })
  @IsIn(['ATP', '+13', '+18'], {
    message: 'La clasificación debe ser ATP, +13 o +18',
  })
  clasificacion: string;

  @ApiPropertyOptional({ example: [1, 2], type: [Number] })
  @IsOptional()
  @IsArray({ message: 'Los géneros deben enviarse como una lista de ids' })
  @IsInt({
    each: true,
    message: 'Cada id de género debe ser un número entero',
  })
  idGeneros?: number[];
}
