import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';

export class CreateBoletoDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: 'El id de función debe ser un número entero' })
  idFuncion: number;

  @ApiProperty({ example: 1 })
  @IsInt({ message: 'El id de cliente debe ser un número entero' })
  idCliente: number;

  @ApiProperty({ example: 12 })
  @IsInt({ message: 'El número de asiento debe ser un número entero' })
  @Min(1, { message: 'El número de asiento debe ser mayor que cero' })
  numeroAsiento: number;

  @ApiPropertyOptional({ example: 35 })
  @IsOptional()
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio pagado debe ser un número con hasta dos decimales' },
  )
  @IsPositive({ message: 'El precio pagado debe ser mayor que cero' })
  precioPagado?: number;
}
