import { Routes } from "@angular/router";

export const proveedoresRoutes: Routes = [
  {
    path: '',
    redirectTo: 'proveedores',
    pathMatch: 'full'
  },
  /*
  {
    path: 'registro-proveedor',
    loadComponent: () => import('./pages/registro-proveedor/registro-proveedor').then(m => m.RegistroProveedorComponent),
  },
  */
  {
    path: 'proveedores',
    loadComponent: () => import('./pages/buscar-proveedor/buscar-proveedor-page/buscar-proveedor-page').then(m => m.BuscarProveedorPage),
  },
  {
    path: 'proveedores/ficha/:uuid',
    loadComponent: () => import('./pages/ficha-proveedor/ficha-proveedor').then(m => m.FichaProveedor),
  },
  {
    path: 'constancia-rnp',
    loadComponent: () => import('./pages/constancia-rnp/constancia-rnp.component').then(m => m.ConstanciaRnpComponent),
  },
   {
    path: 'proveedores/:id',
    loadComponent: () => import('./pages/buscar-proveedor/proveedor/detalle-proveedor/detalle-proveedor.component').then(m => m.DetalleProveedorComponent),
  },

];
