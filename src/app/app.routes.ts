import { Routes } from '@angular/router';
import { Inicial } from './components/inicial/inicial';

export const routes: Routes = [
  {
    path: '',
    component: Inicial
  },
  {
    path: 'usuarios',
    loadChildren: () =>
      import('./modules/usuarios/usuarios-module').then(
        (module) => module.UsuariosModule
      )
  },
  {
    path: 'productos',
    loadChildren: () =>
      import('./modules/productos/productos-module').then(
        (module) => module.ProductosModule
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];