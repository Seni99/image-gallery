import { Component, signal } from '@angular/core';
import { ImageItemComponent } from '../image-item/image-item';
import { CdkDragDrop, CdkDropList, CdkDrag, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ImageItemComponent, CdkDropList, CdkDrag],
  templateUrl: './gallery.html',
})
export class GalleryComponent {
  // Tu lista de imágenes
  images = signal<any[]>([
    { id: 1, url: 'https://picsum.photos/id/10/500/500', title: 'Bosque' },
    { id: 2, url: 'https://picsum.photos/id/20/500/500', title: 'Escritorio' },
    { id: 3, url: 'https://picsum.photos/id/30/500/500', title: 'Taza' }
  ]);

  // --- ESTO ES LO QUE TE FALTA ---
  removeImage(id: number) {
    const confirmed = window.confirm('¿Seguro que quieres eliminar esta imagen?');
    if (confirmed) {
      this.images.update(prev => prev.filter(img => img.id !== id));
    }
  }

  drop(event: CdkDragDrop<any[]>) {
    this.images.update(prev => {
      const newArray = [...prev];
      moveItemInArray(newArray, event.previousIndex, event.currentIndex);
      return newArray;
    });
  }
}