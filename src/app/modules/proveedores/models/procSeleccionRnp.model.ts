import { ApiResponse } from "../../common/models/apiResponse.model";

export interface ProcSeleccionRnp {
  idProcSelec: number;
  idMprProveedor: number;
  numCodigo: string;
  entidad: string;
  descripcion: string;
  tipProceso: string;
  resultado: string;
  fecha: string;
  indActivo: number;
  codusuCreareg: string;
  fecejeCreareg: string;
  indDel: number;
  uuidContrPriv: string;
}

export interface ProcSeleccionRnpDto {
  status: ApiResponse;
  data: ProcSeleccionRnp[];
}
