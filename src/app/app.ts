import { Component } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [GalleryComponent],
  template: '<app-gallery></app-gallery>',
})
export class AppComponent {}
