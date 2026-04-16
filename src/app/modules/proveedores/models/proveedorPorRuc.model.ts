import { FormControl } from "@angular/forms";
import { ApiResponse } from "../../common/models/apiResponse.model";
import { ProveedorSello } from "./proveedorSello.model";
import { ProveedorUbigeo } from "./proveedorUbigeo.model";

export interface ProveedorPorRuc {
  idProveedor: number;
  razonSocial: string;
  ruc: string;
  tipoContribuyente: string;
  estado: string;
  condicion: string;
  conformacionSocietaria: string;
  ubigeo: ProveedorUbigeo;
  telefono: string;
  email: string;
  montoCMC: number;
  montoCLC: number;
  especialidades: string;
  sello?: ProveedorSello | null;
}

export interface ProveedorPorRucDto {
  status: ApiResponse;
  data: ProveedorPorRuc;
}
