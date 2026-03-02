import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('OtrasEspecies')
export class OtrasEspecies {
  @PrimaryGeneratedColumn()
  id_otras_especies: number;

  @Column({ nullable: true })
  nombre_cientifico: string;
}