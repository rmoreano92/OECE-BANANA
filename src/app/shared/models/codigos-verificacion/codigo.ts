export interface IGenerarCodigoRequest {
  correo: string;
  celular: string;
}

export interface IGenerarCodigoResponse {
  generado: boolean;
}

export interface IValidarCodigoRequest {
  correo: string;
  celular: string;
  codigo: string;
}

export interface IValidarCodigoResponse {
  valido: boolean;
}
