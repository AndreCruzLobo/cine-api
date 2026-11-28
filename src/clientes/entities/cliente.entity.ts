import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('cliente')
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'idCliente' })
  idCliente: number;

  @Column({ type: 'varchar', length: 100 })
  nombres: string;

  @Column({ type: 'varchar', length: 60 })
  paterno: string;

  @Column({ type: 'varchar', length: 60, nullable: true })
  materno: string | null;

  @Column({ type: 'varchar', length: 150 })
  email: string;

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

  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos: Relation<Boleto[]>;
}
