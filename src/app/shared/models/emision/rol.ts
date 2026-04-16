import { IArchivoTemporal } from "../archivos/temporal";

export interface IRolRequest {
    idSolUsuario: number;
    idRol: number;
    nomRol: string;
    sustento: string;
    indDel: boolean;
    listaArchivos: IArchivoTemporal[];
}

export interface IRolResponse {
    idSolUsuariorol: number;
    idSolUsuario: number;
    idRol: number;
    nomRol: string;
    listaArchivo: IArchivoTemporal[];
}

export interface IGuardarRolesResponse {
  mensaje: string;
  exitoso: boolean;
}

export interface IActualizarRolesResponse {
  mensaje: string;
  exitoso: boolean;
}
