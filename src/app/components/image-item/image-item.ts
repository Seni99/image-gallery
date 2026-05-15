import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-image-item',
  standalone: true,
  templateUrl: './image-item.html',
})
export class ImageItemComponent {
  
  imageData = input.required<any>(); 
  

  isFeatured = input<boolean>(false); 


  isSelected = input<boolean>(false); 

  onDelete = output<number>(); 

  handleDelete(event: Event) {
    event.stopPropagation(); 
    this.onDelete.emit(this.imageData().id);
  }
}