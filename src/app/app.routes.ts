import { Routes } from '@angular/router';
import { proveedoresRoutes } from './modules/proveedores/proveedores.routes';

export const routes: Routes = [

  /*
  {
    path: '',
    loadComponent: () => import('./core/layout/layout').then((m) => m.Layout),
    children: [...proveedoresRoutes],
  } 
*/

  {
  path: '',
  loadChildren: () => import('./modules/proveedores/proveedores.routes') .then(m => m.proveedoresRoutes),
   }
];
