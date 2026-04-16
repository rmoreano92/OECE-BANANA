import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { SugerenciasCoincidencias, SugerenciaItem } from '../sugerencias-coincidencias/sugerencias-coincidencias';

@Component({
  selector: 'app-buscador-proveedores',
  standalone: true,
  imports: [ReactiveFormsModule, MatIconModule, SugerenciasCoincidencias],
  templateUrl: './buscador-proveedores.html',
  styleUrl: './buscador-proveedores.scss',
})
export class BuscadorProveedores {
  @Input({ required: true }) form!: FormGroup;

  @Input() mostrarSugerencias = false;
  @Input() sugerencias: SugerenciaItem[] = [];

  @Output() buscar = new EventEmitter<void>();
  @Output() limpiar = new EventEmitter<void>();
  @Output() inputCambio = new EventEmitter<void>();
  @Output() seleccionarSugerencia = new EventEmitter<SugerenciaItem>();
  @Output() abrirBusquedaRecomendada = new EventEmitter<void>();

  @ViewChild('inputWrapper', { static: true }) inputWrapperRef!: ElementRef<HTMLElement>;

  // Opcional: helpers para template (más limpio)
  get textoBusqueda(): string {
    return (this.form?.get('textoBusqueda')?.value ?? '').toString();
  }

  onLimpiarClick(): void {
    if (!this.textoBusqueda) return;
    this.limpiar.emit();
  }

  onSubmit(): void {
    this.buscar.emit();
  }
}
