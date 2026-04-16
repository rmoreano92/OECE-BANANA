import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import {
  BusquedaAvanzadaRequest,
  DataResponse,
  PaginaProveedoresDto,
  ProveedorCardDto,
  ProveedorCardVM,
  dtoToVM,
} from '../models/proveedor.model';
import { ProveedorPorRucDto } from '../models/proveedorPorRuc.model';
import { ContratoPrivadoDeclaradoRnpDto } from '../models/contratoPrivadoDeclaradoRnp.model';
import { ProcSeleccionRnpDto } from '../models/procSeleccionRnp.model';

export interface PaginaProveedoresVM {
  proveedores: ProveedorCardVM[];
  total: number;
  pagina: number;
  tamanio: number;
  totalPaginas: number;
}

@Injectable({ providedIn: 'root' })
export class ProveedorService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/proveedores`;

  // ─── 1. Top 100 más buscados (paginado) ────────────────────
  getTop100(pagina = 0, tamanio = 9): Observable<PaginaProveedoresVM> {
    const params = new HttpParams()
      .set('pagina', pagina)
      .set('tamanio', tamanio);

    return this.http
      .get<DataResponse<PaginaProveedoresDto>>(`${this.baseUrl}/top-100`, { params })
      .pipe(map(r => this.mapPagina(r.data)));
  }

  // ─── 2. Buscar por RUC (exacto) ────────────────────────────
  buscarPorRuc(ruc: string): Observable<PaginaProveedoresVM> {
    return this.http
      .get<DataResponse<ProveedorCardDto>>(`${this.baseUrl}/ruc/${ruc}`)
      .pipe(
        map(r => ({
          proveedores: [dtoToVM(r.data)],
          total: 1,
          pagina: 0,
          tamanio: 1,
          totalPaginas: 1,
        })),
      );
  }

  // ─── 3. Buscar por código extranjero no domiciliado ────────
  buscarPorCodigoExtranjero(cod: string): Observable<PaginaProveedoresVM> {
    return this.http
      .get<DataResponse<ProveedorCardDto>>(`${this.baseUrl}/codigo-extranjero/${cod}`)
      .pipe(
        map(r => ({
          proveedores: [dtoToVM(r.data)],
          total: 1,
          pagina: 0,
          tamanio: 1,
          totalPaginas: 1,
        })),
      );
  }

  // ─── 4. Coincidencias / Typeahead ──────────────────────────
  getCoincidencias(texto: string, limite = 10): Observable<ProveedorCardVM[]> {
    const params = new HttpParams()
      .set('texto', texto)
      .set('limite', limite);

    return this.http
      .get<DataResponse<ProveedorCardDto[]>>(`${this.baseUrl}/coincidencias`, { params })
      .pipe(map(r => (r.data ?? []).map(dtoToVM)));
  }

  // ─── 5. Búsqueda avanzada (POST) ──────────────────────────
  busquedaAvanzada(request: BusquedaAvanzadaRequest): Observable<PaginaProveedoresVM> {
    return this.http
      .post<DataResponse<PaginaProveedoresDto>>(`${this.baseUrl}/busqueda-avanzada`, request)
      .pipe(map(r => this.mapPagina(r.data)));
  }


  // ─── Helper ────────────────────────────────────────────────
  private mapPagina(p: PaginaProveedoresDto): PaginaProveedoresVM {
    return {
      proveedores: (p.contenido ?? []).map(dtoToVM),
      total: p.total,
      pagina: p.pagina,
      tamanio: p.tamanio,
      totalPaginas: p.totalPaginas,
    };
  }

  //PROVEEDOR POR UUID
  getProveedorPorUuid(proveedorUuid: string): Observable<ProveedorPorRucDto> {
    return this.http
      .get<ProveedorPorRucDto>(`${environment.apiUrl}/proveedores-oracle/idproveedor/${proveedorUuid}`);
  }

  getContratoPrivadoDeclaradoRnp(proveedorUuid: string): Observable<ContratoPrivadoDeclaradoRnpDto> {
    return this.http
      .get<ContratoPrivadoDeclaradoRnpDto>(`${environment.apiUrl}/contratos-privados-declarados-rnp/idproveedor/${proveedorUuid}`);
  }

   getProcedimientosSeleccionRnp(proveedorUuid: string): Observable<ProcSeleccionRnpDto> {
    return this.http
      .get<ProcSeleccionRnpDto>(`${environment.apiUrl}/procesos-seleccion-rnp/idproveedor/${proveedorUuid}`);
  }

}
