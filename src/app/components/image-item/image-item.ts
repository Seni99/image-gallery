import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-image-item',
  standalone: true,
  templateUrl: './image-item.html',
})
export class ImageItemComponent {
  // El input para los datos de la imagen
  imageData = input.required<any>(); 
  
  // ¡ESTO ES LO QUE FALTA! El input para saber si es destacada
  // Por defecto lo ponemos en false
  isFeatured = input<boolean>(false); 

  // El output para avisar del borrado
  onDelete = output<number>(); 

  handleDelete(event: Event) {
    event.stopPropagation(); 
    this.onDelete.emit(this.imageData().id);
  }
}