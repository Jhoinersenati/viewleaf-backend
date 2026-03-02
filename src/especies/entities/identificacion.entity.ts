import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Especie } from './especie.entity';
import { Usuario } from './usuario.entity';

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
  diametro_menor: string; // Corregido de 'minor' a 'menor' según tu imagen

  @Column({ nullable: true })
  altura_total: string;

  @Column({ nullable: true })
  altura_fuste: string; // Nuevo campo

  @Column({ nullable: true })
  altura_comercial: string; // Nuevo campo

  @Column({ nullable: true })
  fecha: string;

  @Column({ nullable: true })
  hora: string;

  @Column({ nullable: true })
  comentario: string;

  // Relaciones y Foreign Keys
  @Column()
  id_especie_app: number;

  @Column()
  id_usuario: number;

  @Column({ nullable: true })
  id_otras_especies: number; // Relación con la tabla OtrasEspecies

  @Column({ nullable: true })
  id_especie_web: number; // ID para sincronización con servidor web

  @Column({ default: 1 })
  estado: number;

  @Column({ nullable: true })
  origen: string; // Para saber si viene de App o Web

  @Column({ default: 0 })
  estado_actualizacion: number; // Para control de cambios

  @Column({ nullable: true })
  id_identificacion_web: number; // ID de referencia remota

  @Column({ type: 'float', nullable: true })
  porcentage_app: number; // Porcentaje de confianza de la IA en la app

  @Column({ type: 'float', nullable: true })
  porcentage_web: number; // Porcentaje validado en web

  // Relación con Especie
  @ManyToOne(() => Especie)
  @JoinColumn({ name: 'id_especie_app' })
  especie: Especie;
}