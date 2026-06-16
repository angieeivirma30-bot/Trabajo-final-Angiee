import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-detalle-producto',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css'
})
export class DetalleProducto {
  private route = inject(ActivatedRoute);

  productos = [
    { id: 1, titulo: 'Notebook Lenovo', precio: 850000, descripcion: 'Notebook para trabajo y estudio', descuento: '10%' },
    { id: 2, titulo: 'Mouse Logitech', precio: 25000, descripcion: 'Mouse inalámbrico', descuento: '5%' },
    { id: 3, titulo: 'Teclado Redragon', precio: 60000, descripcion: 'Teclado mecánico gamer', descuento: '15%' }
  ];

  idProducto = Number(this.route.snapshot.paramMap.get('id'));

  producto = this.productos.find(
    producto => producto.id === this.idProducto
  );
}
