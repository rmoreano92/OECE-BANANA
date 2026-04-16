import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarjetaProveedor } from '../tarjeta-proveedor/tarjeta-proveedor';
import { ProveedorCardVM } from '../../../../models/proveedor.model';

@Component({
  selector: 'app-lista-tarjetas-proveedor',
  standalone: true, 
  imports: [CommonModule, TarjetaProveedor],
  templateUrl: './lista-tarjetas-proveedor.html',
  styleUrl: './lista-tarjetas-proveedor.scss',
})
export class ListaTarjetasProveedor {
  @Input() proveedores: ProveedorCardVM[] = [];
  @Output() verFicha = new EventEmitter<ProveedorCardVM>();

  onVerFicha(p: ProveedorCardVM) {
    this.verFicha.emit(p);
  }

  trackByProv(_i: number, p: ProveedorCardVM) {
    return p.proveedorUuid;
  }
}
