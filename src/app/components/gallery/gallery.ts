import { Component, signal } from '@angular/core';
import { Image } from '../../image.interface';
import { ImageItemComponent } from '../image-item/image-item';



@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ImageItemComponent],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class GalleryComponent {
  // Aquí usamos signal() para gestionar el estado de forma reactiva
  images = signal<Image[]>([
    { id: 1, url: 'https://picsum.photos/id/10/600/400', title: 'Montañas' },
    { id: 2, url: 'https://picsum.photos/id/20/600/400', title: 'Escritorio' },
    { id: 3, url: 'https://picsum.photos/id/30/600/400', title: 'Taza' },
    { id: 4, url: 'https://picsum.photos/id/40/600/400', title: 'Gato' },
    { id: 5, url: 'https://picsum.photos/id/50/600/400', title: 'Paisaje' },
    { id: 6, url: 'https://picsum.photos/id/60/600/400', title: 'Árboles' }
  ]);
}