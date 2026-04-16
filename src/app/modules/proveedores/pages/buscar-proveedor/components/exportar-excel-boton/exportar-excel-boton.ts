import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-exportar-excel-boton',
  imports: [],
  templateUrl: './exportar-excel-boton.html',
  styleUrl: './exportar-excel-boton.scss',
})
export class ExportarExcelBoton {

  @Output() clickBoton = new EventEmitter<void>();

}
