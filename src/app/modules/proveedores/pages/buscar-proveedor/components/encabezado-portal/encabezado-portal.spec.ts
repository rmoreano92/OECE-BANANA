import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EncabezadoPortal } from './encabezado-portal';

describe('EncabezadoPortal', () => {
  let component: EncabezadoPortal;
  let fixture: ComponentFixture<EncabezadoPortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EncabezadoPortal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EncabezadoPortal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
