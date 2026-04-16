export interface ITipoDocumento {
  idTipo: number;
  idTipoPadre: number | null;
  nombreTipo: string;
  descripcionTipo: string;
  descripcionCorta: string;
  descripcionObservacion: string | null;
  codigoEquivalente: string | null;
  indicadorActivo: boolean | null;
}

export interface ITipoDocumentoComun {
  idTipo: number;
  nombreTipo: string;
  descripcionTipo: string;
  descripcionCorta: string;
}

export interface ApiResponse<T> {
  status: {
    code: number;
    status: string;
    message: string;
  };
  data: T;
}
