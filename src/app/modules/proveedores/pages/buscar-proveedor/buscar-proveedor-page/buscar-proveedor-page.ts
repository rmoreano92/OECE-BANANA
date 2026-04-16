import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, Subject, Subscription, of, EMPTY } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, filter, map, startWith, switchMap, tap } from 'rxjs/operators';

import { EncabezadoPortal } from '../components/encabezado-portal/encabezado-portal';
import { BuscadorProveedores } from '../components/buscador-proveedores/buscador-proveedores';
import { SugerenciaItem } from '../components/sugerencias-coincidencias/sugerencias-coincidencias';
import { TopProveedores } from '../components/top-proveedores/top-proveedores';

import { ProveedorService, PaginaProveedoresVM } from '../../../services/proveedor.service';
import { ProveedorCardVM, BusquedaAvanzadaRequest } from '../../../models/proveedor.model';
import { ExcelExportService } from '../../../services/excel-export.service';
import { FiltrosBusquedaLateral } from '../components/filtros-busqueda-lateral/filtros-busqueda-lateral';
import { FiltroBusquedaOverlay, FiltrosBusquedaAvanzadaVM } from '../components/filtro-busqueda-overlay/filtro-busqueda-overlay';
import { OverlayModule } from '@angular/cdk/overlay';
import { PiePagina } from '../components/pie-pagina/pie-pagina';
import { Cuentanos } from '../components/cuentanos/cuentanos';

/** Regex: 11 dígitos = RUC */
const RUC_REGEX = /^\d{11}$/;

/** Regex: dígitos que NO son 11 = posible código extranjero no domiciliado */
const COD_EXTRANJERO_REGEX = /^\d+$/;

/** Mapa tipo registro overlay → código backend */
const TIPO_REGISTRO_MAP: Record<string, number> = {
  bienes: 1,
  servicios: 2,
  ejecutorObra: 3,
  consultorObra: 4,
};

@Component({
  selector: 'app-buscar-proveedor-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EncabezadoPortal,
    OverlayModule,
    BuscadorProveedores,
    TopProveedores,
    FiltrosBusquedaLateral,
    FiltroBusquedaOverlay,
    Cuentanos,
    PiePagina,
  ],
  templateUrl: './buscar-proveedor-page.html',
  styleUrl: './buscar-proveedor-page.scss',
})
export class BuscarProveedorPage implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private proveedorService = inject(ProveedorService);
  private excelExportService = inject(ExcelExportService);


  @ViewChild('overlay') overlay!: FiltroBusquedaOverlay;

  loading = signal(true);
  error = signal(false);
  esBusqueda = signal(false);

  // UI state
  mostrarSugerencias = signal(false);
  mostrarFiltrosLupa = signal(false);

  // Filtros avanzados (overlay)
  filtrosAvanzados: FiltrosBusquedaAvanzadaVM = {
    favoritos: '',
    tipoRegistro: {
      bienes: false,
      servicios: false,
      ejecutorObra: false,
      consultorObra: false,
    },
    especialidades: [],
    categorias: [],
  };

  form = this.fb.group({
    textoBusqueda: ['', [Validators.maxLength(200)]],
  });

  // ── Estado de la vista ─────────────────────────────────────
  vm = signal<PaginaProveedoresVM>({
    proveedores: [],
    total: 0,
    pagina: 0,
    tamanio: 9,
    totalPaginas: 0,
  });

  /** Request actual de búsqueda avanzada (null = modo Top 100) */
  private busquedaActual: BusquedaAvanzadaRequest | null = null;

  /** Proveedores acumulados desde la página 0 hasta la actual */
  private proveedoresAcumulados: ProveedorCardVM[] = [];

  private subs = new Subscription();

  // ── Sugerencias (typeahead) ────────────────────────────────
  sugerencias$: Observable<SugerenciaItem[]> = EMPTY;

  ngOnInit(): void {
    this.cargarTop100(0, 9);

    this.sugerencias$ = this.form.get('textoBusqueda')!.valueChanges.pipe(
      startWith(''),
      map(v => (v ?? '').trim()),
      tap(texto => {
        this.mostrarSugerencias.set(texto.length >= 3);
      }),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap(texto => {
        if (texto.length < 3) return of([]);
        return this.proveedorService.getCoincidencias(texto, 5).pipe(
          map(vms => vms.map(vm => ({
            razonSocial: vm.razonSocial,
            ruc: vm.ruc,
            codExtranjeroNoDomiciliado: vm.codExtranjeroNoDomiciliado,
          }))),
          catchError(() => of([])),
        );
      }),
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  // ── Carga inicial Top 100 ─────────────────────────────────
  private cargarTop100(pagina: number, tamanio: number): void {
    this.loading.set(true);
    this.error.set(false);
    this.esBusqueda.set(false);
    this.busquedaActual = null;

    this.subs.add(
      this.proveedorService.getTop100(pagina, tamanio).subscribe({
        next: (r) => {
          this.acumularProveedores(r, pagina);
          this.vm.set(r);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.error.set(true);
        },
      }),
    );
  }

  // ── Búsqueda avanzada (server-side) ───────────────────────
  private ejecutarBusqueda(request: BusquedaAvanzadaRequest): void {
    this.loading.set(true);
    this.error.set(false);
    this.esBusqueda.set(true);
    this.busquedaActual = request;

    this.subs.add(
      this.proveedorService.busquedaAvanzada(request).subscribe({
        next: (r) => {
          this.acumularProveedores(r, request.pagina ?? 0);
          this.vm.set(r);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.error.set(true);
        },
      }),
    );
  }

  // ── Búsqueda exacta (RUC o CE) ───────────────────────────
  private ejecutarBusquedaExacta(obs$: Observable<PaginaProveedoresVM>): void {
    this.loading.set(true);
    this.error.set(false);
    this.esBusqueda.set(true);
    this.busquedaActual = null;
    const tamanioActual = this.vm().tamanio;

    this.subs.add(
      obs$.subscribe({
        next: (r) => {
          this.proveedoresAcumulados = [...r.proveedores];
          this.vm.set({ ...r, tamanio: tamanioActual });
          this.loading.set(false);
          this.mostrarFiltrosLupa.set(true);
        },
        error: () => {
          this.vm.set({ proveedores: [], total: 0, pagina: 0, tamanio: 9, totalPaginas: 0 });
          this.loading.set(false);
          this.error.set(true);
        },
      }),
    );
  }

  /** Acumula proveedores: si es página 0, resetea; si avanza, agrega. */
  private acumularProveedores(r: PaginaProveedoresVM, pagina: number): void {
    if (pagina === 0) {
      this.proveedoresAcumulados = [...r.proveedores];
    } else {
      this.proveedoresAcumulados = [...this.proveedoresAcumulados, ...r.proveedores];
    }
  }

  // ===== Handlers =====

  onInputBusqueda(): void {
    const texto = (this.form.get('textoBusqueda')?.value ?? '').trim();
    this.mostrarSugerencias.set(texto.length >= 3);
  }

  onSeleccionarSugerencia(item: SugerenciaItem): void {
    this.form.patchValue({ textoBusqueda: item.razonSocial });
    this.mostrarSugerencias.set(false);
    this.mostrarFiltrosLupa.set(true);

    if (RUC_REGEX.test(item.ruc)) {
      this.ejecutarBusquedaExacta(this.proveedorService.buscarPorRuc(item.ruc));
    } else if (item.codExtranjeroNoDomiciliado) {
      this.ejecutarBusquedaExacta(
        this.proveedorService.buscarPorCodigoExtranjero(item.codExtranjeroNoDomiciliado),
      );
    } else {
      this.ejecutarBusqueda({
        texto: item.razonSocial,
        pagina: 0,
        tamanio: this.vm().tamanio,
      });
    }
  }

  onLimpiarBusqueda(): void {
    this.mostrarFiltrosLupa.set(false);
    this.form.reset({ textoBusqueda: '' });
    this.mostrarSugerencias.set(false);
    this.busquedaActual = null;
    this.filtrosAvanzados = {
      favoritos: 'VIGENTES',
      tipoRegistro: {
        bienes: false,
        servicios: false,
        ejecutorObra: false,
        consultorObra: false,
      },
      especialidades: [],
      categorias: [],
      departamento: undefined,
      provincia: undefined,
      distrito: undefined,
    };
    this.cargarTop100(0, this.vm().tamanio);
  }

  onBuscar(): void {
    const texto = (this.form.get('textoBusqueda')?.value ?? '').trim();
    if (texto.length < 3) return;

    this.mostrarFiltrosLupa.set(true);
    this.mostrarSugerencias.set(false);

    // Detectar tipo de búsqueda
    if (RUC_REGEX.test(texto)) {
      this.ejecutarBusquedaExacta(this.proveedorService.buscarPorRuc(texto));
      return;
    }

    // Numérico pero no 11 dígitos → código extranjero no domiciliado
    if (COD_EXTRANJERO_REGEX.test(texto) && texto.length !== 11) {
      this.ejecutarBusquedaExacta(this.proveedorService.buscarPorCodigoExtranjero(texto));
      return;
    }

    // Texto general → búsqueda avanzada con texto
    this.ejecutarBusqueda({
      texto,
      pagina: 0,
      tamanio: this.vm().tamanio,
    });
  }

  onAbrirBusquedaRecomendada(): void {
    this.overlay?.toggle();
  }

  @HostListener('document:keydown.escape')
  onEscapeError(): void {
    if (this.error()) this.error.set(false);
  }

  onCerrarError(): void {
    this.error.set(false);
  }

  onReintentar(): void {
    if (this.busquedaActual) {
      this.ejecutarBusqueda(this.busquedaActual);
    } else {
      this.cargarTop100(this.vm().pagina, this.vm().tamanio);
    }
  }

  onDescargarExcelTop(): void {
    const textoBusqueda = (this.form.get('textoBusqueda')?.value ?? '').trim();
    this.excelExportService.exportarProveedores(
      this.proveedoresAcumulados,
      textoBusqueda,
      this.filtrosAvanzados,
    );
  }

  onVerFichaProveedor(prov: ProveedorCardVM): void {
    void this.router.navigate(['/proveedores', prov.proveedorUuid]);
  }

  // ── Paginación (server-side) ──────────────────────────────
  onCambiarPageSize(pageSize: number): void {
    const tamanio = Number(pageSize) || 9;
    if (this.busquedaActual) {
      this.ejecutarBusqueda({ ...this.busquedaActual, pagina: 0, tamanio });
    } else {
      this.cargarTop100(0, tamanio);
    }
  }

  onPrimeraPagina(): void {
    this.irAPagina(0);
  }

  onAnteriorPagina(): void {
    this.irAPagina(Math.max(0, this.vm().pagina - 1));
  }

  onSiguientePagina(): void {
    const siguiente = this.vm().pagina + 1;
    if (siguiente < this.vm().totalPaginas) {
      this.irAPagina(siguiente);
    }
  }

  onUltimaPagina(): void {
    const ultima = this.vm().totalPaginas - 1;
    if (ultima > this.vm().pagina) {
      this.irAPagina(ultima);
    }
  }

  onIrAPagina(pagina: number): void {
    this.irAPagina(pagina);
  }

  private irAPagina(pagina: number): void {
    if (this.busquedaActual) {
      this.ejecutarBusqueda({ ...this.busquedaActual, pagina, tamanio: this.vm().tamanio });
    } else {
      this.cargarTop100(pagina, this.vm().tamanio);
    }
  }

  // ── Filtros overlay (búsqueda recomendada) ────────────────
  onAplicarBusquedaAvanzada(f: FiltrosBusquedaAvanzadaVM): void {
    this.filtrosAvanzados = f;
    this.mostrarFiltrosLupa.set(false);

    const tiposRegistro: number[] = [];
    for (const [key, cod] of Object.entries(TIPO_REGISTRO_MAP)) {
      if ((f.tipoRegistro as any)[key]) tiposRegistro.push(cod);
    }

    const texto = (this.form.get('textoBusqueda')?.value ?? '').trim();

    const request: BusquedaAvanzadaRequest = {
      texto: texto.length >= 3 ? texto : undefined,
      favorito: (f.favoritos as any) || undefined,
      tiposRegistro: tiposRegistro.length ? tiposRegistro : undefined,
      especialidades: f.especialidades.length ? f.especialidades : undefined,
      categorias: f.categorias.length ? f.categorias : undefined,
      pagina: 0,
      tamanio: this.vm().tamanio,
    };

    this.ejecutarBusqueda(request);
  }

  onLimpiarBusquedaAvanzada(): void {
    this.filtrosAvanzados = {
      favoritos: 'VIGENTES',
      tipoRegistro: {
        bienes: false,
        servicios: false,
        ejecutorObra: false,
        consultorObra: false,
      },
      especialidades: [],
      categorias: [],
      departamento: undefined,
      provincia: undefined,
      distrito: undefined,
    };

    this.cargarTop100(0, this.vm().tamanio);
  }

  // ── Filtros laterales ─────────────────────────────────────
  onFiltrarLateral(request: BusquedaAvanzadaRequest & { nombreDepartamento?: string; nombreProvincia?: string; nombreDistrito?: string }): void {
    // Capturar nombres de ubigeo para el Excel
    this.filtrosAvanzados = {
      ...this.filtrosAvanzados,
      departamento: request.nombreDepartamento,
      provincia: request.nombreProvincia,
      distrito: request.nombreDistrito,
    };

    this.ejecutarBusqueda({
      ...request,
      tamanio: this.vm().tamanio,
    });
  }
}

