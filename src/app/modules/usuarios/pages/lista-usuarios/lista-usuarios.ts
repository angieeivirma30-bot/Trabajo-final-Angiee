import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-usuarios',
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.css'
})
export class ListaUsuarios {

  usuarios = [
    {
      id: 1,
      nombre: 'Ana García',
      email: 'ana@email.com',
      rol: 'Administrador',
      activo: true
    },
    {
      id: 2,
      nombre: 'Carlos Pérez',
      email: 'carlos@email.com',
      rol: 'Editor',
      activo: false
    },
    {
      id: 3,
      nombre: 'María López',
      email: 'maria@email.com',
      rol: 'Usuario',
      activo: true
    }
  ];

  eliminarUsuario(id: number) {
    this.usuarios = this.usuarios.filter(
      usuario => usuario.id !== id
    );
  }

  cambiarEstado(id: number) {
    const usuario = this.usuarios.find(
      usuario => usuario.id === id
    );

    if (usuario) {
      usuario.activo = !usuario.activo;
    }
  }
}