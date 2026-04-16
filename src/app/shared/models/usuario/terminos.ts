export interface TerminosMensajeEnvelope {
  status: {
    code: number | string;
    status: string;
    message: string;
  };
  data: {
    mensajeT01: {
      idMensaje: number;
      idNorma: number;
      desNorma: string;
      idApp: number;
      msjePrincipal: string;
      msjeConfirmacion: string | null;
      idFormato: number;
      desFormato: string;
      indActivo: number;
    };
    resultadoT01: {
      codigo: string;
      mensaje: string;
      nivel: number;
      mensajes: {
        data: any;
      };
    };
  } | null;
}

export interface TerminosConsentimientoRequest {
  idMensaje: number;
  codigoTramite: string;
  idDocIdentidad: number;
  docIdentidad: string;
  codUsuario: string;
  usuCrea: string;
  ipCrea: string;
}

export interface TerminosConsentimientoEnvelope {
  status: {
    code: number;
    status: string;
    message: string;
  };
  data: {
    resultadoT01: {
      codigo: string;
      mensaje: string;
      nivel: number;
      mensajes: {
        data: any;
      };
    };
  };
}
