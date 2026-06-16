import { Routes } from '@angular/router';
import { ListaProductos } from './pages/lista-productos/lista-productos';
import { DetalleProducto } from './pages/detalle-producto/detalle-producto';

export const routes: Routes = [
  {
    path: '',
    component: ListaProductos
  },
  {
    path: ':id',
    component: DetalleProducto
  }
];
