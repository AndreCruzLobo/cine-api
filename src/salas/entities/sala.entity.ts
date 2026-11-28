import {
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Column,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcion.entity.js';

@Entity('sala')
export class Sala {
  @PrimaryGeneratedColumn({ name: 'idSala' })
  idSala: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'int' })
  capacidad: number;

  @Column({ type: 'varchar', length: 10 })
  tipo: string;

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

  @OneToMany(() => Funcion, (funcion) => funcion.sala)
  funciones: Relation<Funcion[]>;
}
