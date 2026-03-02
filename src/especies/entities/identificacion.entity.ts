import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Especie } from './especie.entity';

@Entity('Identificacion')
export class Identificacion {
  @PrimaryGeneratedColumn()
  id_identificacion: number;

  @Column({ nullable: true })
  ruta_image: string;

  @Column({ nullable: true })
  codigo: string;

  @Column({ nullable: true })
  latitud: string;

  @Column({ nullable: true })
  longitud: string;

  @Column({ nullable: true })
  diametro_mayor: string;

  @Column({ nullable: true })
  diametro_minor: string;

  @Column({ nullable: true })
  altura_total: string;

  @Column({ nullable: true })
  fecha: string;

  @Column({ nullable: true })
  hora: string;

  @Column({ nullable: true })
  comentario: string;

  // Relación con la especie (id_especie_app)
  @ManyToOne(() => Especie)
  @JoinColumn({ name: 'id_especie_app' })
  especie: Especie;

  @Column()
  id_usuario: number;

  @Column({ default: 1 })
  estado: number;
}