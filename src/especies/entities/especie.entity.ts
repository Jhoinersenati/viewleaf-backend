import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Especie')
export class Especie {
    @PrimaryGeneratedColumn()
    id_especie: number;

    @Column({ nullable: true })
    nombre_cientifico: string;

    @Column({ nullable: true })
    nombre_comun: string;

    @Column({ nullable: true })
    sinonimio: string;

    @Column({ nullable: true })
    autoridad_taxonomica: string;

    @Column({ type: 'text', nullable: true })
    descripcion: string;

    @Column({ nullable: true })
    ciclo_vital: string;

    @Column({ nullable: true })
    reproduccion: string;

    @Column({ nullable: true })
    referencia_bibliografica: string;

    @Column({ nullable: true })
    id_imagen: number;

    @Column({ nullable: true })
    id_taxonomia: number;
}