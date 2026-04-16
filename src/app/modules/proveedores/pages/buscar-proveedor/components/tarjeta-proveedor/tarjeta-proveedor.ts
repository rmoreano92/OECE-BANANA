import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ProveedorCardVM } from '../../../../models/proveedor.model';
 
@Component({
  selector: 'app-tarjeta-proveedor',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './tarjeta-proveedor.html',
  styleUrl: './tarjeta-proveedor.scss',
})
export class TarjetaProveedor {
  @Input({ required: true }) proveedor!: ProveedorCardVM;

  @Output() verFicha = new EventEmitter<ProveedorCardVM>();
}
