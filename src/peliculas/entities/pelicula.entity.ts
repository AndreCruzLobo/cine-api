import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcion.entity.js';
import { Genero } from '../../generos/entities/genero.entity.js';

@Entity('pelicula')
export class Pelicula {
  @PrimaryGeneratedColumn({ name: 'idPelicula' })
  idPelicula: number;

  @Column({ type: 'varchar', length: 150 })
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number;

  @Column({ type: 'varchar', length: 5 })
  clasificacion: string;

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

  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones: Relation<Funcion[]>;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: {
      name: 'idPelicula',
      referencedColumnName: 'idPelicula',
    },
    inverseJoinColumn: {
      name: 'idGenero',
      referencedColumnName: 'idGenero',
    },
  })
  generos: Relation<Genero[]>;
}
