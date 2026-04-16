import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Subscription, merge, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, filter, switchMap, tap } from 'rxjs/operators';

import { UbigeoItem } from '../../../../models/ubigeo.models';
import { BusquedaAvanzadaRequest } from '../../../../models/proveedor.model';
import { UbigeoService } from '../../../../services/ubigeo.service';

const TIPO_REGISTRO_MAP: Record<string, number> = {
  bienes: 1,
  servicios: 2,
  ejecutorObra: 3,
  consultorObra: 4,
};

@Component({
  selector: 'app-filtros-busqueda-lateral',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatIconModule,
    MatFormFieldModule,
    MatDividerModule,
    MatSelectModule,
    MatCheckboxModule,
  ],
  templateUrl: './filtros-busqueda-lateral.html',
  styleUrl: './filtros-busqueda-lateral.scss',
})
export class FiltrosBusquedaLateral implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private ubigeoService = inject(UbigeoService);

  /** Texto de búsqueda actual (inyectado por el padre) */
  @Input() textoBusqueda = '';

  @Output() filtrar = new EventEmitter<BusquedaAvanzadaRequest & { nombreDepartamento?: string; nombreProvincia?: string; nombreDistrito?: string }>();
  @Output() cerrar = new EventEmitter<void>();

  form!: FormGroup;

  departamentos = signal<UbigeoItem[]>([]);
  provincias = signal<UbigeoItem[]>([]);
  distritos = signal<UbigeoItem[]>([]);

  loadingDep = signal(false);
  loadingProv = signal(false);
  loadingDist = signal(false);

  private subs = new Subscription();

  ngOnInit(): void {
    this.form = this.fb.group({
      estadoProveedor: [null],
      departamento: [null],
      provincia: [null],
      distrito: [null],
      bienes: [false],
      servicios: [false],
      ejecutorObra: [false],
      consultorObra: [false],
    });

    this.cargarDepartamentos();
    this.wireDepartamentoToProvincia();
    this.wireProvinciaToDistrito();
    this.wireEmitirFiltros();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  limpiarTodo(): void {
    this.form.reset({
      estadoProveedor: null,
      departamento: null,
      provincia: null,
      distrito: null,
      bienes: false,
      servicios: false,
      ejecutorObra: false,
      consultorObra: false,
    });

    this.provincias.set([]);
    this.distritos.set([]);
    this.emitirFiltros();
  }

  // ── Emitir filtros al padre ──────────────────────────────────
  private wireEmitirFiltros(): void {
    this.subs.add(
      merge(
        this.form.get('estadoProveedor')!.valueChanges,
        this.form.get('departamento')!.valueChanges,
        this.form.get('provincia')!.valueChanges,
        this.form.get('distrito')!.valueChanges,
        this.form.get('bienes')!.valueChanges,
        this.form.get('servicios')!.valueChanges,
        this.form.get('ejecutorObra')!.valueChanges,
        this.form.get('consultorObra')!.valueChanges,
      )
        .pipe(debounceTime(150))
        .subscribe(() => this.emitirFiltros()),
    );
  }

  private emitirFiltros(): void {
    const v = this.form.getRawValue();

    const tiposRegistro: number[] = [];
    for (const [key, cod] of Object.entries(TIPO_REGISTRO_MAP)) {
      if (v[key]) tiposRegistro.push(cod);
    }

    const nombreDep = this.departamentos().find(d => d.cod === v.departamento)?.nombre;
    const nombreProv = this.provincias().find(p => p.cod === v.provincia)?.nombre;
    const nombreDist = this.distritos().find(d => d.cod === v.distrito)?.nombre;

    this.filtrar.emit({
      texto: this.textoBusqueda || undefined,
      favorito: v.estadoProveedor || undefined,
      tiposRegistro: tiposRegistro.length ? tiposRegistro : undefined,
      codDepartamento: v.departamento || undefined,
      codProvincia: v.provincia || undefined,
      codDistrito: v.distrito || undefined,
      pagina: 0,
      tamanio: 9,
      nombreDepartamento: nombreDep,
      nombreProvincia: nombreProv,
      nombreDistrito: nombreDist,
    });
  }

  // ── Ubigeo cascading ─────────────────────────────────────────
  private cargarDepartamentos(): void {
    this.loadingDep.set(true);
    this.ubigeoService.getDepartamentos().subscribe({
      next: (data) => this.departamentos.set(data ?? []),
      error: (err) => console.error('Error departamentos', err),
      complete: () => this.loadingDep.set(false),
    });
  }

  private wireDepartamentoToProvincia(): void {
    this.subs.add(
      this.form
        .get('departamento')!
        .valueChanges.pipe(
          distinctUntilChanged(),
          tap(() => {
            this.provincias.set([]);
            this.distritos.set([]);
            this.form.patchValue({ provincia: null, distrito: null }, { emitEvent: false });
          }),
          filter((dep) => !!dep),
          tap(() => {
            this.loadingProv.set(true);
            this.loadingDist.set(false);
          }),
          switchMap((dep: string) =>
            this.ubigeoService.getProvincias(dep).pipe(
              catchError((err) => {
                console.error('Error provincias', err);
                return of([] as UbigeoItem[]);
              }),
            ),
          ),
          tap(() => this.loadingProv.set(false)),
        )
        .subscribe((data) => this.provincias.set(data ?? [])),
    );
  }

  private wireProvinciaToDistrito(): void {
    this.subs.add(
      this.form
        .get('provincia')!
        .valueChanges.pipe(
          distinctUntilChanged(),
          tap(() => {
            this.distritos.set([]);
            this.form.patchValue({ distrito: null }, { emitEvent: false });
          }),
          filter((prov) => !!prov),
          tap(() => this.loadingDist.set(true)),
          switchMap((prov: string) =>
            this.ubigeoService.getDistritos(prov).pipe(
              catchError((err) => {
                console.error('Error distritos', err);
                return of([] as UbigeoItem[]);
              }),
            ),
          ),
          tap(() => this.loadingDist.set(false)),
        )
        .subscribe((data) => this.distritos.set(data ?? [])),
    );
  }
}
