export class CreateIdentificacionDto {
  ruta_image?: string;
  codigo?: string;
  latitud?: string;
  longitud?: string;
  diametro_mayor?: string;
  diametro_minor?: string;
  altura_total?: string;
  fecha?: string;
  hora?: string;
  comentario?: string;
  id_especie_app: number; // ID de la especie que se identificó
  id_usuario: number;
}