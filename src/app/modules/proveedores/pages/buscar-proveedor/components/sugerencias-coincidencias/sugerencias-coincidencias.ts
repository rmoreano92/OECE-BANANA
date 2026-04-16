import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface SugerenciaItem {
  razonSocial: string;
  ruc: string;
  codExtranjeroNoDomiciliado?: string | null;
}

@Component({
  selector: 'app-sugerencias-coincidencias',
  imports: [CommonModule],
  templateUrl: './sugerencias-coincidencias.html',
  styleUrl: './sugerencias-coincidencias.scss',
})
export class SugerenciasCoincidencias {
  @Input() visible = false;
  @Input() items: SugerenciaItem[] = [];

  @Output() seleccionar = new EventEmitter<SugerenciaItem>();

  onSeleccionar(item: SugerenciaItem) {
    this.seleccionar.emit(item);
  }
}
