import { IArchivoTemporal, ISubirArchivoTemporalResponse } from "../archivos/temporal";

export interface ISolicitanteRequest {
    idTipoDoc: number;
    nomTipoDoc: string;
    numDoc: string;
    prenombres: string;
    primerApellido: string;
    segundoApellido?: string;
    rucEntidad: string;
    razonSocial: string;
    nomEntidad: string;
    cargoSolicitante: string;
    correoSolicitante: string;
    celular: string;
    telefono?: string;
    anexo?: string;
    idEntOrganodesconcentra: number;
    idCarpetaSustento: number;
    urlSustento: string;
    esGie: boolean;
    soyElSolicitante: boolean;
    idTipoSolicitud: number;
    listaArchivos: IArchivoTemporal[];
}

export interface ISolicitanteResponse {
    idTipoDoc: number;
    nomTipoDoc: string;
    numDoc: string;
    prenombres: string;
    primerApellido: string;
    segundoApellido?: string;
    correo: string;
    celular: string;
    rucEntidad: string;
    nomEntidad: string;
    idTipoCargo: number;
    cargoSolicitante: string;
    telefono?: string;
    anexo?: string;
    razonSocial: string;
    idEntOrganodesconcentra: number;
    urlSustento: string;
    listaArchivo: ISubirArchivoTemporalResponse[];
}

export interface IGuardarSolicitanteResponse {
    uuidSolicitud: string;
}

export interface IActualizarSolicitanteResponse {
  mensaje: string;
  exitoso: boolean;
}
