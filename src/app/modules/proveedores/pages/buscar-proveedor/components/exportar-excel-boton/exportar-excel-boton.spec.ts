import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportarExcelBoton } from './exportar-excel-boton';

describe('ExportarExcelBoton', () => {
  let component: ExportarExcelBoton;
  let fixture: ComponentFixture<ExportarExcelBoton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExportarExcelBoton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExportarExcelBoton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
