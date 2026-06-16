import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { routes } from './productos-routing-module';
import { ListaProductos } from './pages/lista-productos/lista-productos';
import { DetalleProducto } from './pages/detalle-producto/detalle-producto';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ListaProductos,
    DetalleProducto
  ]
})
export class ProductosModule {}
