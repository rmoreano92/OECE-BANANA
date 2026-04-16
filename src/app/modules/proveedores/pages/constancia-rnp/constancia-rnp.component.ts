import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

type Registro = {
  titulo: string;
  vigenciaDesde: string; // dd/MM/yyyy
};

@Component({
  selector: 'app-constancia-rnp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './constancia-rnp.component.html',
  styleUrls: ['./constancia-rnp.component.scss'],
})
export class ConstanciaRnpComponent {
  // Datos (puedes reemplazar por API)
  ruc = signal('10028185974');
  tituloPrincipal = signal('REGISTRO NACIONAL DE PROVEEDORES');
  subtituloRojo1 = signal('CONSTANCIA DE INSCRIPCION');
  subtituloRojo2 = signal('PARA SER PARTICIPANTE, POSTOR Y CONTRATISTA');

  nombre = signal('GUERRERO NAVARRO WILLIAM');
  domicilio = signal('PIURA - PIURA - VEINTISEIS DE OCTUBRE');
  domicilioNota = signal('(Segun informacion declarada en la SUNAT)');

  registros = signal<Registro[]>([
    { titulo: 'PROVEEDOR DE BIENES', vigenciaDesde: '12/02/2026' },
    { titulo: 'PROVEEDOR DE SERVICIOS', vigenciaDesde: '12/02/2026' },
  ]);

  fechaImpresion = signal('12/02/2026');

  onImprimir() {
    window.print();
  }

  onRetornar() {
    history.back();
  }

  onVerificar() {
    // Reemplaza con tu ruta real
    window.open('#', '_blank');
  }
}
