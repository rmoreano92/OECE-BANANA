import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { ExportarExcelBoton } from '../exportar-excel-boton/exportar-excel-boton';
import { ListaTarjetasProveedor } from '../lista-tarjetas-proveedor/lista-tarjetas-proveedor';
import { Paginacion } from '../paginacion/paginacion';
import { ProveedorCardVM } from '../../../../models/proveedor.model';

@Component({
  selector: 'app-top-proveedores',
  imports: [
    CommonModule,
    ExportarExcelBoton,
    ListaTarjetasProveedor,
    Paginacion,
  ],
  templateUrl: './top-proveedores.html',
  styleUrl: './top-proveedores.scss',
})
export class TopProveedores  implements OnInit,   OnChanges{


   @Input() proveedores: ProveedorCardVM[] = [];
   @Input() esBusqueda = false;

   ngOnChanges(changes: SimpleChanges) {

    if (changes['proveedores']) {

      console.log('proveedores cambiaron:',changes['proveedores'].currentValue);

    }
  }

   

  @Input() totalRegistros = 0;
  @Input() totalTop = 100;

  @Input() pageIndex = 0;
  @Input() pageSize = 9;
  @Input() totalPaginas = 0;

  @Input() pageSizeOptions: number[] = [9, 12, 15];

  @Output() descargarExcel = new EventEmitter<void>();
  @Output() verFicha = new EventEmitter<ProveedorCardVM>();

  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() primera = new EventEmitter<void>();
  @Output() anterior = new EventEmitter<void>();
  @Output() siguiente = new EventEmitter<void>();
  @Output() ultima = new EventEmitter<void>();
  @Output() irAPagina = new EventEmitter<number>();

  
  ngOnInit(): void {
      
  }



}
