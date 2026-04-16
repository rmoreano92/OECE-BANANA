import {
  OverlayModule,
  CdkOverlayOrigin,
  ConnectedPosition,
  Overlay,
  ScrollStrategy,
} from '@angular/cdk/overlay';
import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { Subscription } from 'rxjs';
import { distinctUntilChanged, startWith } from 'rxjs/operators';

export interface FiltrosBusquedaAvanzadaVM {
  favoritos?: string;
  tipoRegistro: {
    bienes: boolean;
    servicios: boolean;
    ejecutorObra: boolean;
    consultorObra: boolean;
  };
  especialidades: string[];
  categorias: string[];
  departamento?: string;
  provincia?: string;
  distrito?: string;
}

type CatalogItem = { value: string; label: string; disabled?: boolean };

type OpcionFavorito = {
  value: string;
  label: string;
};

type TipoRegistroItem = {
  key: 'bienes' | 'servicios' | 'ejecutorObra' | 'consultorObra';
  label: string;
  disabled?: boolean;
};

type Seccion = 'favoritos' | 'tipoRegistro' | 'especialidad' | 'categoria';

@Component({
  selector: 'app-filtro-busqueda-overlay',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    OverlayModule,
    MatCheckboxModule,
    MatRadioModule,
    MatButtonModule,
  ],
  templateUrl: './filtro-busqueda-overlay.html',
  styleUrl: './filtro-busqueda-overlay.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FiltroBusquedaOverlay implements OnDestroy {
  @Input() value!: FiltrosBusquedaAvanzadaVM;
  @Output() aplicar = new EventEmitter<FiltrosBusquedaAvanzadaVM>();
  @Output() limpiar = new EventEmitter<void>();

  @Input() origin!: CdkOverlayOrigin | ElementRef<HTMLElement> | HTMLElement;

  private fb = inject(FormBuilder);
  private overlay = inject(Overlay);

  private subs = new Subscription();

  scrollStrategy: ScrollStrategy = this.overlay.scrollStrategies.block();

  positions: ConnectedPosition[] = [
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
  ];

  abierto = false;

  favoritosCatalogo: OpcionFavorito[] = [
    { value: 'VIGENTES', label: 'Vigentes' },
    { value: 'NO_VIGENTES', label: 'No vigentes' },
    { value: 'VIGENTES_SIN_SANCION', label: 'Vigentes y sin sanción vigente' },
    { value: 'SIN_SANCION_VIGENTE', label: 'Sin sanción vigente' },
    { value: 'TOP_CMC', label: '100 proveedores con mayor CMC' },
  ];

  tipoRegistroCatalogo: TipoRegistroItem[] = [
    { key: 'bienes', label: 'Bienes', disabled: false },
    { key: 'servicios', label: 'Servicios', disabled: false },
    { key: 'ejecutorObra', label: 'Ejecutor de Obra', disabled: false },
    { key: 'consultorObra', label: 'Consultor de Obra', disabled: false },
  ];

  // Catálogos
  especialidadesCatalogo: CatalogItem[] = [
    { value: 'CO-EDIF', label: 'Consultoría de obras en edificaciones y afines' },
    { value: 'CO-VIAL', label: 'Consultoría en obras viales, puertos y afines' },
    { value: 'CO-SAN', label: 'Consultoría en obras de saneamiento y afines' },
    { value: 'CO-ELEC', label: 'Consultoría en obras electromecánicas, energética, telecomunicaciones y afines' },
    { value: 'CO-REP', label: 'Consultoría en obras de represas, irrigaciones y afines' },
  ];
  categoriasCatalogo: string[] = ['A', 'B', 'C', 'D'];

  especialidadesDisabled = true;
  categoriasDisabled = true;

  activeSection: Seccion = 'favoritos';

  setActive(section: Seccion) {
    this.activeSection = section;
  }

  isActive(section: Seccion) {
    return this.activeSection === section;
  }

  form = this.fb.group({
    favoritos: ['VIGENTES'],
    tipoRegistro: this.fb.group({
      bienes: false,
      servicios: false,
      ejecutorObra: false,
      consultorObra: false,
    }),
    especialidades: this.fb.control<string[]>({ value: [], disabled: true }), // ✅ arranca bloqueado
    categorias: this.fb.control<string[]>({ value: [], disabled: true }), // ✅ arranca bloqueado
  });

  constructor() {
    // 1) consultorObra => habilita/deshabilita especialidades y categorías
    const consultorCtrl = this.form.get('tipoRegistro.consultorObra')!;
    const espCtrl = this.form.controls.especialidades;
    const catCtrl = this.form.controls.categorias;

    this.subs.add(
      consultorCtrl.valueChanges
        .pipe(startWith(consultorCtrl.value), distinctUntilChanged())
        .subscribe((isConsultor) => {
          if (isConsultor) {
            espCtrl.enable({ emitEvent: false });
            this.especialidadesDisabled = false;
            // categorías se habilitan SOLO si ya hay especialidad marcada
            const hasEsp = (espCtrl.value ?? []).length > 0;
            if (hasEsp) {
              catCtrl.enable({ emitEvent: false });
              this.categoriasDisabled = false;
            } else {
              catCtrl.disable({ emitEvent: false });
              this.categoriasDisabled = true;
            }
          } else {
            // si desmarcas consultor => bloquea y limpia dependencias
            espCtrl.setValue([], { emitEvent: false });
            catCtrl.setValue([], { emitEvent: false });
            espCtrl.disable({ emitEvent: false });
            catCtrl.disable({ emitEvent: false });
            this.especialidadesDisabled = true;
            this.categoriasDisabled = true;
          }
        }),
    );

    // 2) especialidades seleccionadas => habilita/deshabilita categorías
    this.subs.add(
      espCtrl.valueChanges
        .pipe(startWith(espCtrl.value), distinctUntilChanged())
        .subscribe((arr) => {
          const isConsultor = !!consultorCtrl.value;
          const hasEsp = (arr ?? []).length > 0;

          if (isConsultor && hasEsp) {
            catCtrl.enable({ emitEvent: false });
            this.categoriasDisabled = false;
          } else {
            catCtrl.setValue([], { emitEvent: false });
            catCtrl.disable({ emitEvent: false });
            this.categoriasDisabled = true;
          }
        }),
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  abrir() {
    if (this.value) {
      this.form.patchValue(
        {
          favoritos: this.value.favoritos ?? 'VIGENTES',
          tipoRegistro: this.value.tipoRegistro ?? {
            bienes: false,
            servicios: false,
            ejecutorObra: false,
            consultorObra: false,
          },
        },
        { emitEvent: false },
      );

      // OJO: especialidades/categorías deben respetar reglas (no solo patch)
      // Primero set values sin emitir, luego forzar re-evaluación habilitado.
      this.form.controls.especialidades.setValue(this.value.especialidades ?? [], {
        emitEvent: false,
      });
      this.form.controls.categorias.setValue(this.value.categorias ?? [], { emitEvent: false });

      // Fuerza la evaluación de reglas:
      const consultor = !!this.form.get('tipoRegistro.consultorObra')!.value;
      if (!consultor) {
        this.form.controls.especialidades.disable({ emitEvent: false });
        this.form.controls.categorias.disable({ emitEvent: false });
        this.especialidadesDisabled = true;
        this.categoriasDisabled = true;
      } else {
        this.form.controls.especialidades.enable({ emitEvent: false });
        this.especialidadesDisabled = false;
        const hasEsp = (this.form.controls.especialidades.value ?? []).length > 0;
        if (hasEsp) {
          this.form.controls.categorias.enable({ emitEvent: false });
          this.categoriasDisabled = false;
        } else {
          this.form.controls.categorias.disable({ emitEvent: false });
          this.categoriasDisabled = true;
        }
      }
    }
    this.abierto = true;
  }

  cerrar() {
    this.abierto = false;
  }

  toggle() {
    this.abierto ? this.cerrar() : this.abrir();
  }

  onAplicar() {
    // getRawValue para incluir campos disabled (por si quieres guardar)
    this.aplicar.emit(this.form.getRawValue() as FiltrosBusquedaAvanzadaVM);
    this.cerrar();
  }

  onLimpiar() {
    this.form.reset(
      {
        favoritos: '',
        tipoRegistro: {
          bienes: false,
          servicios: false,
          ejecutorObra: false,
          consultorObra: false,
        },
        especialidades: [],
        categorias: [],
      },
      { emitEvent: true },
    ); // emitEvent true para que se apliquen reglas

    this.limpiar.emit();
  }

  // ===== arrays helpers (respetan disabled) =====

  hasEspecialidad(value: string): boolean {
    return (this.form.controls.especialidades.value ?? []).includes(value);
  }

  toggleEspecialidad(value: string, checked: boolean): void {
    if (this.form.controls.especialidades.disabled) return;

    const current = this.form.controls.especialidades.value ?? [];
    const next = checked ? [...new Set([...current, value])] : current.filter((x) => x !== value);
    this.form.controls.especialidades.setValue(next);
  }

  hasCategoria(value: string): boolean {
    return (this.form.controls.categorias.value ?? []).includes(value);
  }

  toggleCategoria(value: string, checked: boolean): void {
    if (this.form.controls.categorias.disabled) return;

    const current = this.form.controls.categorias.value ?? [];
    const next = checked ? [...new Set([...current, value])] : current.filter((x) => x !== value);
    this.form.controls.categorias.setValue(next);
  }
}
