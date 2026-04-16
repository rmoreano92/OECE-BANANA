import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltrosBusquedaLateral } from './filtros-busqueda-lateral';

describe('FiltrosBusquedaLateral', () => {
  let component: FiltrosBusquedaLateral;
  let fixture: ComponentFixture<FiltrosBusquedaLateral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltrosBusquedaLateral]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltrosBusquedaLateral);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
