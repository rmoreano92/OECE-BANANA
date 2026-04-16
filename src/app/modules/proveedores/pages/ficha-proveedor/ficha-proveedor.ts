import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-ficha-proveedor',
  standalone: true,
  template: `
    <div class="ficha-placeholder">
      <h1>Ficha del Proveedor</h1>
      <p>UUID: {{ uuid }}</p>
      <p>Esta página está en construcción.</p>
      <a routerLink="/proveedores">Volver al buscador</a>
    </div>
  `,
  styles: [`
    .ficha-placeholder {
      max-width: 600px;
      margin: 80px auto;
      padding: 40px;
      text-align: center;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
    }
    h1 { color: #1f3a8a; margin-bottom: 16px; }
    p { color: #374151; margin-bottom: 8px; }
    a { color: #2563eb; text-decoration: underline; }
  `],
  imports: [],
})
export class FichaProveedor {
  private route = inject(ActivatedRoute);
  uuid = this.route.snapshot.paramMap.get('uuid') ?? '';
}
