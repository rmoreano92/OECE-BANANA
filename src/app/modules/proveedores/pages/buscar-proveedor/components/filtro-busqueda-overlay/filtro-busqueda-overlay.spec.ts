import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroBusquedaOverlay } from './filtro-busqueda-overlay';

describe('FiltroBusquedaOverlay', () => {
  let component: FiltroBusquedaOverlay;
  let fixture: ComponentFixture<FiltroBusquedaOverlay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroBusquedaOverlay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroBusquedaOverlay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
