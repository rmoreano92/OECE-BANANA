import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { ProveedorService } from '../../../../services/proveedor.service';
import { ApiStatusCode } from '../../../../../common/enums/global.enum';
import { ProcSeleccionRnp } from '../../../../models/procSeleccionRnp.model';
import {
  formatFecha,
  normalize,
  parseDate,
} from '../../../../../common/utilities/utilities';

type SortColumn =
  | 'nro'
  | 'entidad'
  | 'descripcion'
  | 'tipoProceso'
  | 'resultado'
  | 'fecha';

@Component({
  selector: 'app-procedimiento-seleccion',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './procedimiento-seleccion.component.html',
  styleUrls: ['./procedimiento-seleccion.component.scss'],
})
export class ProcedimientoSeleccionComponent implements OnChanges {
  @Input() proveedorId!: string;

  collapsed = false;
  searchTerm = '';
  pageSize = 5;
  currentPage = 1;

  sortColumn: SortColumn = 'nro';
  sortDirection: 'asc' | 'desc' = 'asc';

  procedimientos: ProcSeleccionRnp[] = [];
  totalProcedimientos = 0;

  formatFecha = formatFecha;
  normalize = normalize;
  parseDate = parseDate;

  constructor(
    private proveedorService: ProveedorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proveedorId']?.currentValue) {
      this.cargarProcedimientosSeleccion();
    }
  }

  cargarProcedimientosSeleccion(): void {
    if (!this.proveedorId || !this.proveedorId.trim()) {
      this.procedimientos = [];
      this.totalProcedimientos = 0;
      this.currentPage = 1;
      return;
    }

    this.procedimientos = [];
    this.totalProcedimientos = 0;
    this.currentPage = 1;

    this.proveedorService
      .getProcedimientosSeleccionRnp(this.proveedorId)
      .subscribe({
        next: (response) => {
          console.log('proveedorId:', this.proveedorId);
          console.log('response procedimientos:', response);

          if (response?.status?.code === ApiStatusCode.Success) {
            this.procedimientos = response.data ?? [];
            this.totalProcedimientos = this.procedimientos.length;
          } else {
            this.procedimientos = [];
            this.totalProcedimientos = 0;
          }

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Error al obtener procedimientos:', error);
          this.procedimientos = [];
          this.totalProcedimientos = 0;
          this.cdr.detectChanges();
        },
      });
  }

  get filteredProcedimientos(): ProcSeleccionRnp[] {
    const term = this.normalize(this.searchTerm.trim());

    if (!term) {
      return this.procedimientos;
    }

    return this.procedimientos.filter((item) =>
      [
        this.formatNro(item.idProcSelec),
        item.entidad ?? '',
        item.descripcion ?? '',
        item.tipProceso ?? '',
        item.resultado ?? '',
        this.formatFecha(item.fecha) ?? '',
      ].some((value) => this.normalize(String(value)).includes(term))
    );
  }

  get sortedProcedimientos(): ProcSeleccionRnp[] {
    const direction = this.sortDirection === 'asc' ? 1 : -1;

    return [...this.filteredProcedimientos].sort((a, b) => {
      let valueA: string | number;
      let valueB: string | number;

      switch (this.sortColumn) {
        case 'nro':
          valueA = a.idProcSelec ?? 0;
          valueB = b.idProcSelec ?? 0;
          break;

        case 'entidad':
          valueA = this.normalize(a.entidad ?? '');
          valueB = this.normalize(b.entidad ?? '');
          break;

        case 'descripcion':
          valueA = this.normalize(a.descripcion ?? '');
          valueB = this.normalize(b.descripcion ?? '');
          break;

        case 'tipoProceso':
          valueA = this.normalize(a.tipProceso ?? '');
          valueB = this.normalize(b.tipProceso ?? '');
          break;

        case 'resultado':
          valueA = this.normalize(a.resultado ?? '');
          valueB = this.normalize(b.resultado ?? '');
          break;

        case 'fecha':
          valueA = this.parseDate(a.fecha ?? '');
          valueB = this.parseDate(b.fecha ?? '');
          break;

        default:
          valueA = 0;
          valueB = 0;
      }

      if (valueA < valueB) return -1 * direction;
      if (valueA > valueB) return 1 * direction;
      return 0;
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.sortedProcedimientos.length / this.pageSize));
  }

  get paginatedProcedimientos(): ProcSeleccionRnp[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.sortedProcedimientos.slice(start, start + this.pageSize);
  }

  get totalParticipaciones(): number {
    return this.procedimientos.length;
  }

  get totalAdjudicados(): number {
    return this.procedimientos.filter(
      (item) => item.resultado === 'Adjudicado'
    ).length;
  }

  get totalNoAdjudicados(): number {
    return this.procedimientos.filter(
      (item) => item.resultado === 'No Adjudicado'
    ).length;
  }

  get tasaExito(): number {
    if (this.totalParticipaciones === 0) {
      return 0;
    }

    return Math.round((this.totalAdjudicados / this.totalParticipaciones) * 100);
  }

  toggleSection(): void {
    this.collapsed = !this.collapsed;
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
  }

  onPageSizeChange(value: number | string): void {
    this.pageSize = Number(value);
    this.currentPage = 1;
  }

  sortBy(column: SortColumn): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      return;
    }

    this.sortColumn = column;
    this.sortDirection = 'asc';
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  exportPdf(): void {
    console.log('Exportar PDF');
  }

  exportExcel(): void {
    console.log('Exportar Excel');
  }

  isSortActive(column: SortColumn, direction: 'asc' | 'desc'): boolean {
    return this.sortColumn === column && this.sortDirection === direction;
  }

  formatCount(count: number): string {
    return count.toString().padStart(2, '0');
  }

  formatNro(value: number): string {
    return value.toString().padStart(2, '0');
  }
}