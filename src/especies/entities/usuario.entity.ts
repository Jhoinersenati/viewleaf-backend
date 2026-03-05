import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Identificacion } from './identificacion.entity';

@Entity('Usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ unique: true })
  email: string;

  @Column()
  clave: string;

  @Column({ nullable: true })
  nombre: string;

  @Column({ nullable: true })
  apellido_paterno: string;

  @Column({ nullable: true })
  apellido_materno: string;

  @Column({ default: 1 })
  id_avatar: number;

  @Column({ default: 1 })
  estado: number;

  // Relación: Un usuario puede realizar muchas identificaciones
  @OneToMany(() => Identificacion, (identificacion) => identificacion.id_usuario)
  identificaciones: Identificacion[];
}