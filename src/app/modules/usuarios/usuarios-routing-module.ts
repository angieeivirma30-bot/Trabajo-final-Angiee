import { Routes } from '@angular/router';
import { ListaUsuarios } from './pages/lista-usuarios/lista-usuarios';
import { DetalleUsuario } from './pages/detalle-usuario/detalle-usuario';
import { CrearUsuario } from './pages/crear-usuario/crear-usuario';

export const routes: Routes = [
  {
    path: '',
    component: ListaUsuarios
  },
  {
    path: 'crear',
    component: CrearUsuario
  },
  {
    path: ':id',
    component: DetalleUsuario
  }
];