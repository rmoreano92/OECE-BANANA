export interface BackendStatus {
  code: number | string;
  status: string;
  message: string;
}

export interface BackendEnvelope<T> {
  status: BackendStatus;
  data: T | null;
}

export interface ConsultaDniData {
  numeroDoc: string;
  nombresPersona: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  fechaEmisionValido: boolean;
}

export type ConsultaDniEnvelope = BackendEnvelope<ConsultaDniData>;
export type ValidarUsuarioEnvelope = BackendEnvelope<null>;
export type ConsultaCeEnvelope = BackendEnvelope<any>;
