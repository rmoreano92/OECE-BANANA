import { ApiResponse } from "../../common/models/apiResponse.model";

export interface ContratoPrivadoDeclaradoRnp {
  idContrPriv: number;
  idMprProveedor: string;
  numCodigo: string;
  nomCli: string;
  objeto: string;
  desObjeto: string;
  monto: number;
  fecSuscripcion: string;
  duracion: number;
  indActivo: number;
  codusuCreareg: string;
  fecejeCreareg: string;
  indDel: number;
  uuidContrPriv: string;
}

export interface ContratoPrivadoDeclaradoRnpDto {
  status: ApiResponse;
  data: ContratoPrivadoDeclaradoRnp[];
}