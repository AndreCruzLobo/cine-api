import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity.js';
import { Funcion } from '../../funciones/entities/funcion.entity.js';
import { decimalTransformer } from '../../common/decimal.transformer.js';

@Entity('boleto')
export class Boleto {
  @PrimaryGeneratedColumn({ name: 'idBoleto' })
  idBoleto: number;

  @Column({ type: 'int' })
  numeroAsiento: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: decimalTransformer,
  })
  precioPagado: number;

  @CreateDateColumn({ name: 'creadoEn', type: 'datetime', precision: 6 })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizadoEn', type: 'datetime', precision: 6 })
  actualizadoEn: Date;

  @DeleteDateColumn({
    name: 'eliminadoEn',
    type: 'datetime',
    precision: 6,
    nullable: true,
  })
  eliminadoEn: Date | null;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, { nullable: false })
  @JoinColumn({ name: 'idFuncion' })
  funcion: Relation<Funcion>;

  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, { nullable: false })
  @JoinColumn({ name: 'idCliente' })
  cliente: Relation<Cliente>;
}
