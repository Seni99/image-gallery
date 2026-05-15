import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageItemComponent } from './image-item';
import { OutputEmitterRef } from '@angular/core';

describe('ImageItemComponent', () => {
  let component: ImageItemComponent;
  let fixture: ComponentFixture<ImageItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ImageItemComponent);
    component = fixture.componentInstance;


    fixture.componentRef.setInput('imageData', {
      id: 1,
      url: 'https://test.com/img.jpg',
      title: 'Imagen de Prueba'
    });

    fixture.detectChanges(); 
  });

 
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar el título de la imagen en el HTML', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.textContent).toContain('Imagen de Prueba');
  });

  it('debe emitir el ID cuando se pulsa el botón de eliminar', () => {
   
    spyOn(component.onDelete, 'emit');

    const button = fixture.nativeElement.querySelector('button');
    button.click();

    expect(component.onDelete.emit).toHaveBeenCalledWith(1);
  });
});

function spyOn(onDelete: OutputEmitterRef<number>, arg1: string) {
  throw new Error('Function not implemented.');
}
