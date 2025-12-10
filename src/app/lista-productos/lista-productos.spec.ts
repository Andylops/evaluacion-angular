import { Component } from '@angular/core';

@Component({
  selector: 'app-lista-productos',
  templateUrl: './lista-productos.component.html'
})
export class ListaProductosComponent {

  productos: string[] = ['Laptop', 'Mouse', 'Teclado'];

  agregarProducto(nombreInput: HTMLInputElement) {
    const valor = nombreInput.value.trim();
    if (valor.length > 0) {
      this.productos.push(valor);
      nombreInput.value = '';
      nombreInput.focus();
    }
  }

}
