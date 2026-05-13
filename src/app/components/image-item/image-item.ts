import { Component, input } from '@angular/core';
import { Image } from '../../image.interface';

@Component({
  selector: 'app-image-item',
  standalone: true,
  templateUrl: './image-item.html',
})
export class ImageItemComponent {
  // Definimos los inputs usando la nueva sintaxis de Signals
  imageData = input.required<Image>();
  isFeatured = input<boolean>(false);
}
