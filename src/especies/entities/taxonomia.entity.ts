import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Especie } from './especie.entity';

@Entity('Taxonomia')
export class Taxonomia {
  @PrimaryGeneratedColumn()
  id_taxonomia: number;

  @Column({ nullable: true })
  reino: string;

  @Column({ nullable: true })
  filo: string;

  @Column({ nullable: true })
  clase: string;

  @Column({ nullable: true })
  orden: string;

  @Column({ nullable: true })
  familia: string;

  // Relación: Una taxonomía puede tener muchas especies asociadas
  @OneToMany(() => Especie, (especie) => especie.taxonomia)
  especies: Especie[];
}