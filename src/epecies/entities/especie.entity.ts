import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('especie') // Nombre de la tabla en la base de datos
export class Especie {
    @PrimaryGeneratedColumn()
    id_taxon: number;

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

    @Column({ nullable: true })
    genero: string;

    @Column({ nullable: true })
    especie: string;

    @Column({ nullable: true })
    nombre_cientifico: string;

    @Column({ nullable: true })
    nombre_comun: string;
}