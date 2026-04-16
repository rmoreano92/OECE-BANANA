export interface IEnvioEmisionRequest {
  uuidSolicitud: string;
  idTipoFirma?: number;
}

export interface IEnvioEmisionResponse {
  numeroSolicitud: string;
  mensaje: string;
}
