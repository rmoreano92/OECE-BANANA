// ── Respuesta genérica del backend ──────────────────────────────
export interface DataResponse<T> {
  status: { code: number; status: string; message: string };
  data: T;
}

// ── DTOs del backend ───────────────────────────────────────────
export type CondicionProveedor = 'INSCRITO' | 'SIN_INSCRIPCION_RNP' | 'EXCEPTUADO';

export interface ProveedorCardDto {
  uuidProveedor: string;
  razonSocial: string;
  ruc: string | null;
  codExtranjeroNoDomiciliado: string | null;
  estado: 'VIGENTE' | 'NO_VIGENTE';
  condicion: CondicionProveedor;
  mensajeAdvertencia: string | null;
  ubigeo: string | null;                 // "DEPARTAMENTO-PROVINCIA-DISTRITO"
  conVigenciaEn: string[] | null;
  sinVigenciaEn: string[] | null;
  tieneSancionVigente: boolean;
}

export interface PaginaProveedoresDto {
  contenido: ProveedorCardDto[];
  total: number;
  pagina: number;       // 0-based
  tamanio: number;
  totalPaginas: number;
}

export interface BusquedaAvanzadaRequest {
  texto?: string;
  favorito?: 'VIGENTES' | 'NO_VIGENTES' | 'SIN_SANCION_VIGENTE' | 'CON_SANCION_VIGENTE' | 'VIGENTES_SIN_SANCION' | 'VIGENTES_CON_SANCION' | 'TOP_CMC';
  tiposRegistro?: number[];       // 1=BIENES, 2=SERVICIOS, 3=EJECUTOR_OBRA, 4=CONSULTOR_OBRA
  especialidades?: string[];      // "CO-EDIF", "CO-VIAL", "CO-SAN", "CO-ELEC", "CO-REP"
  categorias?: string[];          // "A", "B", "C", "D"
  codDepartamento?: string;
  codProvincia?: string;
  codDistrito?: string;
  pagina?: number;
  tamanio?: number;
}

// ── View Model del frontend ────────────────────────────────────
export interface ProveedorCardVM {
  proveedorUuid: string;
  razonSocial: string;
  ruc: string;
  codExtranjeroNoDomiciliado: string | null;
  vigente: boolean;
  condicion: CondicionProveedor;
  tieneSancionVigente: boolean;
  ubigeo: string;                  // "DEPARTAMENTO-PROVINCIA-DISTRITO"
  vigenciaEn: string[];
  sinVigenciaEn: string[];
  mensajeAlerta: string | null;
}

// ── Mapper DTO → VM ────────────────────────────────────────────
export function dtoToVM(dto: ProveedorCardDto): ProveedorCardVM {
  const condicion: CondicionProveedor = dto.condicion ?? 'INSCRITO';

  return {
    proveedorUuid: dto.uuidProveedor,
    razonSocial: dto.razonSocial ?? '',
    ruc: dto.ruc ?? '—',
    codExtranjeroNoDomiciliado: dto.codExtranjeroNoDomiciliado ?? null,
    vigente: dto.estado === 'VIGENTE',
    condicion,
    tieneSancionVigente: dto.tieneSancionVigente ?? false,
    ubigeo: dto.ubigeo ?? '—',
    vigenciaEn: dto.conVigenciaEn ?? [],
    sinVigenciaEn: dto.sinVigenciaEn ?? [],
    mensajeAlerta: condicion !== 'INSCRITO' ? (dto.mensajeAdvertencia ?? null) : null,
  };
}
