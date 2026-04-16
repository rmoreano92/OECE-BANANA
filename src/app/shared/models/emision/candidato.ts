import { IArchivoTemporal, ISubirArchivoTemporalResponse } from "../archivos/temporal";

export interface ICandidatoRequest {
  idTipoDoc: number;
  nomTipoDoc: string;
  numDoc: string;
  prenombres: string;
  primerApellido: string;
  segundoApellido?: string;
  codAirshp?: string;
  telefono?: string;
  anexo?: string;
  celular: string;
  correo: string;
  cargo: string;
  idCondicionLaboral: number;
  idEntOrgano: number;
  idEntOrganoUO: number;
  uuidSolicitud: string;
  listaArchivos: IArchivoTemporal[];
}

export interface ICandidatoResponse {
  idSolUsuario: number;
  idTipoDoc: number;
  nomTipoDoc: string;
  numDoc: string;
  prenombres: string;
  primerApellido: string;
  segundoApellido?: string;
  codAirshp?: string;
  telefono?: string;
  anexo?: string;
  celular: string;
  correo: string;
  idCondicionLaboral: number;
  idEntOrgano: number;
  idEntOrganoUO: number;
  cargo: string;
  rucEntidad: string;
  nomEntidad: string;
  listaArchivo: ISubirArchivoTemporalResponse[];
}

export interface IGuardarCandidatoResponse {
  idSolUsuario: number;
}
