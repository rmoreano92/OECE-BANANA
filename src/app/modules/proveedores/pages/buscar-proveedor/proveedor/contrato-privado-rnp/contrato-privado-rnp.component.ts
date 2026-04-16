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

import { ContratoPrivadoDeclaradoRnp } from '../../../../models/contratoPrivadoDeclaradoRnp.model';
import {
  formatCurrency,
  formatFecha,
  normalize,
  parseDate,
} from '../../../../../common/utilities/utilities';
import { ProveedorService } from '../../../../services/proveedor.service';
import { ApiStatusCode } from '../../../../../common/enums/global.enum';

type SortColumn =
  | 'nro'
  | 'cliente'
  | 'objeto'
  | 'descripcion'
  | 'monto'
  | 'fechaSuscripcion'
  | 'duracion';

@Component({
  selector: 'app-contrato-privado-rnp',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './contrato-privado-rnp.component.html',
  styleUrls: ['./contrato-privado-rnp.component.scss'],
})
export class ContratoPrivadoRnpComponent implements OnChanges {
  @Input() proveedorId!: string;

  collapsed = false;
  showNote = true;
  searchTerm = '';
  pageSize = 5;
  currentPage = 1;

  sortColumn: SortColumn = 'nro';
  sortDirection: 'asc' | 'desc' = 'asc';

  contratos: ContratoPrivadoDeclaradoRnp[] = [];
  totalContratos = 0;

  formatFecha = formatFecha;
  normalize = normalize;
  parseDate = parseDate;
  formatCurrency = formatCurrency;

  constructor(
    private proveedorService: ProveedorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proveedorId']?.currentValue) {
      this.cargarContratosPrivadosDeclarados();
    }
  }

  cargarContratosPrivadosDeclarados(): void {
    if (!this.proveedorId || !this.proveedorId.trim()) {
      this.contratos = [];
      this.totalContratos = 0;
      this.currentPage = 1;
      return;
    }

    this.contratos = [];
    this.totalContratos = 0;
    this.currentPage = 1;

    this.proveedorService
      .getContratoPrivadoDeclaradoRnp(this.proveedorId)
      .subscribe({
        next: (response) => {
          console.log('proveedorId:', this.proveedorId);
          console.log('response contratos privados:', response);

          if (response?.status?.code === ApiStatusCode.Success) {
            this.contratos = response.data ?? [];
            this.totalContratos = this.contratos.length;
          } else {
            this.contratos = [];
            this.totalContratos = 0;
          }

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Error al obtener contratos privados:', error);
          this.contratos = [];
          this.totalContratos = 0;
          this.cdr.detectChanges();
        },
      });
  }

  get filteredContratos(): ContratoPrivadoDeclaradoRnp[] {
    const term = this.normalize(this.searchTerm.trim());

    if (!term) {
      return this.contratos;
    }

    return this.contratos.filter((contrato) =>
      [
        this.formatNro(contrato.idContrPriv),
        contrato.nomCli ?? '',
        contrato.objeto ?? '',
        contrato.desObjeto ?? '',
        this.formatCurrency(contrato.monto) ?? '',
        contrato.fecSuscripcion ?? '',
        contrato.duracion ?? '',
      ].some((value) => this.normalize(String(value)).includes(term))
    );
  }

  get sortedContratos(): ContratoPrivadoDeclaradoRnp[] {
    const direction = this.sortDirection === 'asc' ? 1 : -1;

    return [...this.filteredContratos].sort((a, b) => {
      let valueA: string | number;
      let valueB: string | number;

      switch (this.sortColumn) {
        case 'nro':
          valueA = a.idContrPriv ?? 0;
          valueB = b.idContrPriv ?? 0;
          break;

        case 'cliente':
          valueA = this.normalize(a.nomCli ?? '');
          valueB = this.normalize(b.nomCli ?? '');
          break;

        case 'objeto':
          valueA = this.normalize(a.objeto ?? '');
          valueB = this.normalize(b.objeto ?? '');
          break;

        case 'descripcion':
          valueA = this.normalize(a.desObjeto ?? '');
          valueB = this.normalize(b.desObjeto ?? '');
          break;

        case 'monto':
          valueA = a.monto ?? 0;
          valueB = b.monto ?? 0;
          break;

        case 'fechaSuscripcion':
          valueA = this.parseDate(a.fecSuscripcion ?? '');
          valueB = this.parseDate(b.fecSuscripcion ?? '');
          break;

        case 'duracion':
          valueA = this.normalize(String(a.duracion ?? ''));
          valueB = this.normalize(String(b.duracion ?? ''));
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
    return Math.max(1, Math.ceil(this.sortedContratos.length / this.pageSize));
  }

  get paginatedContratos(): ContratoPrivadoDeclaradoRnp[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.sortedContratos.slice(start, start + this.pageSize);
  }

  toggleSection(): void {
    this.collapsed = !this.collapsed;
  }

  closeNote(): void {
    this.showNote = false;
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

  verDetalle(item: ContratoPrivadoDeclaradoRnp): void {
    console.log('Ver detalle', item);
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