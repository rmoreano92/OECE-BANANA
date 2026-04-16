export interface IValidacionConsentimiento {
  valido: boolean;
  mensaje: string;
  uuidSolicitud: string;
}

export interface ICandidatoDatos {
  idTipoDoc: number;
  numDoc: string;
  prenombres: string;
  primerApellido: string;
  segundoApellido?: string;
  celular: string;
  correo: string;
}

export interface IAceptarTerminos {
  flagTerminos: boolean;
  flagPoliticas: boolean;
}

export interface IAceptarTerminosResponse {
  exitoso: boolean;
  mensaje: string;
  uuidSolicitud: string;
}
