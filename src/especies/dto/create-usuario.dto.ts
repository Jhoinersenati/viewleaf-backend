export class CreateUsuarioDto {
  email: string;
  clave: string;
  nombre?: string;
  apellido_paterno?: string;
  apellido_materno?: string;
  id_avatar?: number;
}