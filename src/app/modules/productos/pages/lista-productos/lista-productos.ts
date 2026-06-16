import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-productos',
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductos {

  productos = [
    {
      id: 1,
      titulo: 'Notebook Lenovo',
      precio: 850000,
      descripcion: 'Notebook para trabajo y estudio',
      descuento: '10%'
    },
    {
      id: 2,
      titulo: 'Mouse Logitech',
      precio: 25000,
      descripcion: 'Mouse inalámbrico',
      descuento: '5%'
    },
    {
      id: 3,
      titulo: 'Teclado Redragon',
      precio: 60000,
      descripcion: 'Teclado mecánico gamer',
      descuento: '15%'
    }
  ];

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(
      producto => producto.id !== id
    );
  }
}