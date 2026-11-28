import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Sala } from '../../salas/entities/sala.entity.js';
import { decimalTransformer } from '../../common/decimal.transformer.js';

@Entity('funcion')
export class Funcion {
  @PrimaryGeneratedColumn({ name: 'idFuncion' })
  idFuncion: number;

  @Column({ type: 'datetime' })
  fechaHora: Date;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: decimalTransformer,
  })
  precio: number;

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

  @ManyToOne(() => Sala, (sala) => sala.funciones, { nullable: false })
  @JoinColumn({ name: 'idSala' })
  sala: Relation<Sala>;

  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, {
    nullable: false,
  })
  @JoinColumn({ name: 'idPelicula' })
  pelicula: Relation<Pelicula>;

  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos: Relation<Boleto[]>;
}
