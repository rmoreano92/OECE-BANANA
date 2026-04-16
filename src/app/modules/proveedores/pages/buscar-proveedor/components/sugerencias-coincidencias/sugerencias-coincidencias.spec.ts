import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SugerenciasCoincidencias } from './sugerencias-coincidencias';

describe('SugerenciasCoincidencias', () => {
  let component: SugerenciasCoincidencias;
  let fixture: ComponentFixture<SugerenciasCoincidencias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SugerenciasCoincidencias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SugerenciasCoincidencias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
