import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GalleryComponent } from './gallery';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('GalleryComponent', () => {
  let component: GalleryComponent;
  let fixture: ComponentFixture<GalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      
      imports: [GalleryComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(GalleryComponent);
    component = fixture.componentInstance;
    
   
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Test 2: Lógica de Negocio (Signals iniciales)
  it('debe tener una lista inicial de imágenes', () => {
    const lista = component.images();
    expect(lista.length).toBeGreaterThan(0);
  });

 
  it('debe alternar la selección de una imagen (toggle)', () => {
    const testId = 1;
    
    component.toggleSelection(testId);
    expect(component.selectedIds().has(testId)).toBe(true);
    expect(component.selectedCount()).toBe(1);

    
    component.toggleSelection(testId);
    expect(component.selectedIds().has(testId)).toBe(false);
    expect(component.selectedCount()).toBe(0);
  });

  it('debe eliminar una imagen del array al llamar a removeImage', () => {
    const totalInicial = component.images().length;
    const idABorrar = component.images()[0].id;

    component.removeImage(idABorrar);

    expect(component.images().length).toBe(totalInicial - 1);
    expect(component.images().find(img => img.id === idABorrar)).toBeUndefined();
  });

  it('debe limpiar la selección tras ejecutar deleteSelected si el usuario confirma', () => {
    
    (window as any).confirm = () => true;
    
    
    component.selectedIds.set(new Set([1, 2]));
    
    component.deleteSelected();

    expect(component.selectedIds().size).toBe(0);
    expect(component.selectedCount()).toBe(0);
  });
});

