import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Taxonomia } from './taxonomia.entity';

@Entity('Especie')
export class Especie {
  @PrimaryGeneratedColumn()
  id_especie: number;

  @Column()
  nombre_cientifico: string;

  @Column()
  nombre_comun: string;

  @Column({ nullable: true })
  sinonimio: string;

  @Column({ nullable: true })
  autoridad_taxonomica: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  ciclo_vital: string;

  @Column({ nullable: true })
  reproduccion: string;

  @Column({ nullable: true })
  referencia_bibliografica: string;

  @Column({ nullable: true })
  id_imagen: number;

  @Column()
  id_taxonomia: number;

  // Añade esta relación para quitar el error de TaxonomiaEntity
  @ManyToOne(() => Taxonomia, (taxonomia) => taxonomia.especies)
  @JoinColumn({ name: 'id_taxonomia' })
  taxonomia: Taxonomia; 
}