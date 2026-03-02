export class CreateIdentificacionDto {
  ruta_image?: string;
  codigo?: string;
  latitud?: string;
  longitud?: string;
  diametro_mayor?: string;
  diametro_menor?: string;
  altura_total?: string;
  altura_fuste?: string;
  altura_comercial?: string;
  fecha?: string;
  hora?: string;
  comentario?: string;
  id_especie_app: number;
  id_usuario: number;
  porcentage_app?: number; // Importante para tus métricas de IA
}