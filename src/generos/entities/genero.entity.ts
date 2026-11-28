import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';

@Entity('genero')
export class Genero {
  @PrimaryGeneratedColumn({ name: 'idGenero' })
  idGenero: number;

  @Column({ type: 'varchar', length: 80 })
  nombre: string;

  @Column({ type: 'varchar', length: 255 })
  descripcion: string;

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

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas: Relation<Pelicula[]>;
}
