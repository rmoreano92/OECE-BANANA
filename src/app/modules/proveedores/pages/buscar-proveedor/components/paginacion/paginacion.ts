import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-paginacion',
  imports: [CommonModule],
  templateUrl: './paginacion.html',
  styleUrl: './paginacion.scss',
})
export class Paginacion {

  @Input() totalRegistros = 0;
  @Input() totalTop = 0;

  @Input() pageIndex = 0; // 0-based
  @Input() pageSize = 9;
  @Input() totalPaginas = 0;

  @Input() pageSizeOptions: number[] = [9, 12, 15];

  get enPrimeraPagina(): boolean {
    return this.pageIndex <= 0;
  }

  get enUltimaPagina(): boolean {
    return this.totalPaginas <= 0 || this.pageIndex >= this.totalPaginas - 1;
  }

  get totalRegistrosDisplay(): string {
    return String(this.totalRegistros).padStart(2, '0');
  }

  /**
   * Genera la lista de páginas visibles: primeras 3, '...', últimas 3.
   * Si la página activa está cerca del inicio o final, se expande ese lado.
   * Ej: [1, 2, 3, '...', 10, 11, 12]
   */
  get paginasVisibles(): (number | string)[] {
    const total = this.totalPaginas;
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const actual = this.pageIndex + 1; // 1-based
    const iniciales = [1, 2, 3];
    const finales = [total - 2, total - 1, total];

    // Si la página activa está en las primeras 4, expandir inicio
    if (actual <= 4) {
      const hasta = Math.max(4, actual + 1);
      const inicio = Array.from({ length: hasta }, (_, i) => i + 1);
      return [...inicio, '...', ...finales];
    }

    // Si la página activa está en las últimas 4, expandir final
    if (actual >= total - 3) {
      const desde = Math.min(total - 3, actual - 1);
      const fin = Array.from({ length: total - desde + 1 }, (_, i) => desde + i);
      return [...iniciales, '...', ...fin];
    }

    // Página activa en el medio
    return [...iniciales, '...', actual - 1, actual, actual + 1, '...', ...finales];
  }

  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() primera = new EventEmitter<void>();
  @Output() anterior = new EventEmitter<void>();
  @Output() siguiente = new EventEmitter<void>();
  @Output() ultima = new EventEmitter<void>();
  @Output() irAPagina = new EventEmitter<number>();

  onChangePageSize(value: string) {
    const n = Number(value);
    this.pageSizeChange.emit(Number.isFinite(n) ? n : this.pageSize);
  }

  onClickPagina(pagina: number): void {
    if (pagina - 1 !== this.pageIndex) {
      this.irAPagina.emit(pagina - 1); // emite 0-based
    }
  }
}
