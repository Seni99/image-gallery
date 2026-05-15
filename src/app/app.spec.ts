import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; 
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 1. Importamos el nombre correcto: AppComponent
      imports: [AppComponent],
      // 2. Usamos el esquema para que ignore errores de etiquetas personalizadas
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('debe crear la aplicación', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    // Comprueba que el componente principal existe
    expect(app).toBeTruthy();
  });
});