import { Component, signal, computed } from '@angular/core';
import { ImageItemComponent } from '../image-item/image-item';
import { CdkDragDrop, CdkDropList, CdkDrag, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ImageItemComponent, CdkDropList, CdkDrag],
  templateUrl: './gallery.html',
})
export class GalleryComponent {
  images = signal<any[]>([
    { id: 1, url: 'https://picsum.photos/id/10/500/500', title: 'Bosque' },
    { id: 2, url: 'https://picsum.photos/id/20/500/500', title: 'Escritorio' },
    { id: 3, url: 'https://picsum.photos/id/30/500/500', title: 'Taza' },
    { id: 4, url: 'https://picsum.photos/id/40/500/500', title: 'Gato' }
  ]);

  // Estado de selección usando un Set
  selectedIds = signal<Set<number>>(new Set());

  // Un "computed" para saber cuántas hay seleccionadas (se actualiza solo)
  selectedCount = computed(() => this.selectedIds().size);

  // Función para seleccionar/deseleccionar (Toggle)
  toggleSelection(id: number) {
    this.selectedIds.update(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }

  // Eliminar todas las seleccionadas
  deleteSelected() {
    const count = this.selectedCount();
    if (window.confirm(`¿Estás segura de eliminar las ${count} imágenes seleccionadas?`)) {
      this.images.update(prev => prev.filter(img => !this.selectedIds().has(img.id)));
      this.selectedIds.set(new Set()); // Limpiar selección
    }
  }

  removeImage(id: number) {
    this.images.update(prev => prev.filter(img => img.id !== id));
    // Si la borras individualmente, quitarla también de la selección
    this.selectedIds.update(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  }

  drop(event: CdkDragDrop<any[]>) {
    this.images.update(prev => {
      const newArray = [...prev];
      moveItemInArray(newArray, event.previousIndex, event.currentIndex);
      return newArray;
    });
  }
}