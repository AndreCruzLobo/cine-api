import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'María Elena' })
  @IsString({ message: 'Los nombres deben ser un texto' })
  @IsNotEmpty({ message: 'Los nombres no pueden estar vacíos' })
  @MaxLength(100, { message: 'Los nombres no pueden superar 100 caracteres' })
  nombres: string;

  @ApiProperty({ example: 'Flores' })
  @IsString({ message: 'El apellido paterno debe ser un texto' })
  @IsNotEmpty({ message: 'El apellido paterno no puede estar vacío' })
  @MaxLength(60, {
    message: 'El apellido paterno no puede superar 60 caracteres',
  })
  paterno: string;

  @ApiPropertyOptional({ example: 'Condori' })
  @IsOptional()
  @IsString({ message: 'El apellido materno debe ser un texto' })
  @MaxLength(60, {
    message: 'El apellido materno no puede superar 60 caracteres',
  })
  materno?: string;

  @ApiProperty({ example: 'maria.flores@example.com' })
  @IsEmail({}, { message: 'El email debe tener un formato válido' })
  @MaxLength(150, { message: 'El email no puede superar 150 caracteres' })
  email: string;
}
