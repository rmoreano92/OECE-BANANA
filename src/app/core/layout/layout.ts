import { Component, computed, inject, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatMenuModule } from '@angular/material/menu';
import { RouterOutlet } from '@angular/router';


import { A11yModule } from '@angular/cdk/a11y';



@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    MatMenuModule,

    A11yModule,

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './layout.html',
})
export class Layout {

 



  ngOnInit() {
   
  }



  cerrarSesionClick(evento: any) {
   
    evento.detail.completarCierreSesion();
  }
}
