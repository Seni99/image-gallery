import { Component, signal } from '@angular/core';
import { ImageItemComponent } from '../image-item/image-item'; // Verifica que la ruta sea correcta

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ImageItemComponent],
  templateUrl: './gallery.html'
})
export class GalleryComponent {
  images = signal<any[]>([
    { id: 1, url: 'https://picsum.photos/id/10/500/500', title: 'Bosque' },
    { id: 2, url: 'https://picsum.photos/id/20/500/500', title: 'Escritorio' },
    { id: 3, url: 'https://picsum.photos/id/30/500/500', title: 'Taza' }
  ]);

  removeImage(id: number) {
    const confirmed = window.confirm('¿Deseas eliminar esta imagen?');
    if (confirmed) {
      this.images.update(prev => prev.filter(img => img.id !== id));
    }
  }
}