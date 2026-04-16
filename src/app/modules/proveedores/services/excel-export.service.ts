import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';

import { ProveedorCardVM } from '../models/proveedor.model';
import { FiltrosBusquedaAvanzadaVM } from '../pages/buscar-proveedor/components/filtro-busqueda-overlay/filtro-busqueda-overlay';

/** Mapa legible para favoritos */
const FAVORITOS_LABEL: Record<string, string> = {
  VIGENTES: 'Vigentes',
  NO_VIGENTES: 'No vigentes',
  SIN_SANCION_VIGENTE: 'Sin sanción vigente',
  CON_SANCION_VIGENTE: 'Con sanción vigente',
  VIGENTES_SIN_SANCION: 'Vigentes sin sanción',
  VIGENTES_CON_SANCION: 'Vigentes con sanción',
  TOP_CMC: 'Top CMC',
};

/** Mapa legible para tipo de registro */
const TIPO_REGISTRO_LABEL: Record<string, string> = {
  bienes: 'Bienes',
  servicios: 'Servicios',
  ejecutorObra: 'Ejecutor de Obra',
  consultorObra: 'Consultor de Obra',
};

@Injectable({ providedIn: 'root' })
export class ExcelExportService {

  exportarProveedores(
    proveedores: ProveedorCardVM[],
    textoBusqueda: string,
    filtros: FiltrosBusquedaAvanzadaVM,
  ): void {
    const wb = XLSX.utils.book_new();

    // ── Hoja 1: Datos-de-Proveedores ──
    const datosRows = proveedores.map(p => ({
      'Nombre o Razón Social': p.razonSocial,
      'RUC': p.ruc,
      'Ubigeo': p.ubigeo,
      'Con vigencia en': p.vigenciaEn.join(', '),
      'Sin vigencia en': p.sinVigenciaEn.join(', '),
      'Observaciones': p.mensajeAlerta ?? '',
    }));

    const wsDatos = XLSX.utils.json_to_sheet(datosRows);
    this.autoAjustarColumnas(wsDatos, datosRows);
    XLSX.utils.book_append_sheet(wb, wsDatos, 'Datos-de-Proveedores');

    // ── Hoja 2: Filtros-Aplicados ──
    const filtrosRows = this.construirFilasFilros(textoBusqueda, filtros);
    const wsFiltros = XLSX.utils.json_to_sheet(filtrosRows);
    this.autoAjustarColumnas(wsFiltros, filtrosRows);
    XLSX.utils.book_append_sheet(wb, wsFiltros, 'Filtros-Aplicados');

    // ── Descargar ──
    XLSX.writeFile(wb, 'proveedores.xlsx');
  }

  private construirFilasFilros(
    textoBusqueda: string,
    filtros: FiltrosBusquedaAvanzadaVM,
  ): Record<string, string>[] {
    const filas: Record<string, string>[] = [];

    // Texto de búsqueda
    filas.push({
      'Texto de Búsqueda': textoBusqueda || '(ninguno)',
      'Filtros': '',
    });

    // Favoritos
    if (filtros.favoritos) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Favoritos: ${FAVORITOS_LABEL[filtros.favoritos] ?? filtros.favoritos}`,
      });
    }

    // Tipo de Registro
    const tiposActivos = Object.entries(filtros.tipoRegistro)
      .filter(([, activo]) => activo)
      .map(([key]) => TIPO_REGISTRO_LABEL[key] ?? key);

    if (tiposActivos.length) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Tipo de Registro: ${tiposActivos.join(', ')}`,
      });
    }

    // Departamento
    if (filtros.departamento) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Departamento: ${filtros.departamento}`,
      });
    }

    // Provincia
    if (filtros.provincia) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Provincia: ${filtros.provincia}`,
      });
    }

    // Distrito
    if (filtros.distrito) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Distrito: ${filtros.distrito}`,
      });
    }

    // Especialidades
    if (filtros.especialidades.length) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Especialidades: ${filtros.especialidades.join(', ')}`,
      });
    }

    // Categorías
    if (filtros.categorias.length) {
      filas.push({
        'Texto de Búsqueda': '',
        'Filtros': `Categorías: ${filtros.categorias.join(', ')}`,
      });
    }

    // Si no hubo filtros, indicarlo
    if (filas.length === 1 && !filtros.favoritos) {
      filas[0]['Filtros'] = '(sin filtros aplicados)';
    }

    return filas;
  }

  private autoAjustarColumnas(ws: XLSX.WorkSheet, data: Record<string, string>[]): void {
    if (!data.length) return;
    const keys = Object.keys(data[0]);
    ws['!cols'] = keys.map(key => {
      const maxLen = Math.max(
        key.length,
        ...data.map(row => (row[key] ?? '').length),
      );
      return { wch: Math.min(maxLen + 2, 60) };
    });
  }
}
