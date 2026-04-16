import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pie-pagina.html',
  styleUrl: './pie-pagina.scss',
})
export class PiePagina {
  fechaHora = signal(this.obtenerFechaHora());

  private obtenerFechaHora(): string {
    const ahora = new Date();
    const opciones: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    const fecha = ahora.toLocaleDateString('es-PE', opciones);
    const hora = ahora.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${fecha} | ${hora}`;
  }
}
