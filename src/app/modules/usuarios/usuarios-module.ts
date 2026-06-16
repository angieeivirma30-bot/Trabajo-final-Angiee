import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { routes } from './usuarios-routing-module';
import { ListaUsuarios } from './pages/lista-usuarios/lista-usuarios';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ListaUsuarios
  ]
})
export class UsuariosModule {}
