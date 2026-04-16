export interface ITerminos {
    idMensaje: number;
    codMensaje: string;
    contenido: string;
    nomMensaje: string;
}

export interface IAceptarTerminosRequest {
    idMensaje: number;
    idTipoDocumento: number;
    numeroDoc: string;
}

export interface IAceptarTerminosResponse {
    id: number;
    fechaReg: string;
}