import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-detalle-usuario',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-usuario.html',
  styleUrl: './detalle-usuario.css'
})
export class DetalleUsuario {
  private route = inject(ActivatedRoute);

  usuarios = [
    { id: 1, nombre: 'Ana García', email: 'ana@email.com', rol: 'Administrador', activo: true },
    { id: 2, nombre: 'Carlos Pérez', email: 'carlos@email.com', rol: 'Editor', activo: false },
    { id: 3, nombre: 'María López', email: 'maria@email.com', rol: 'Usuario', activo: true }
  ];

  idUsuario = Number(this.route.snapshot.paramMap.get('id'));

  usuario = this.usuarios.find(
    usuario => usuario.id === this.idUsuario
  );
}