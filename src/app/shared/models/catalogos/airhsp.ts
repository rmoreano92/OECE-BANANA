export interface IPersonaAirhsp {
    numeroDocumentoIdentidad: string;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    codigoAirhsp: string;
    codigoTipoDocumentoIdentidad: string;
    descripcionTipoDocumentoIdentidad: string;
    codigoTipoPersona: string;
    descripcionTipoPersona: string;
    codigoCargoFuncional: string;
    descripcionCargoFuncional: string;
    codigoGrupoOcupacional: string;
    descripcionGrupoOcupacional: string;
    codigoRegimenLaboral: string;
    descripcionRegimenLaboral: string;
    codigoRegimenPensionario: string;
    descripcionRegimenPensionario: string;
    estadoEmpleado: string;
    fechaIngreso: string;
    fechaCese: string;
    codigoUnidadEjecutora: string;
    descripcionUnidadEjecutora: string;
    codigoNivelGobierno: string;
    descripcionNivelGobierno: string;
    codigoPliego: string;
    descripcionPliego: string;
    codigoSector: string;
    descripcionSector: string;
}

export interface IValidarPersonaAirhspResponse {
    resultado: boolean;
    codigoAirhsp: 0;
    mensajeAirhsp: string;
}