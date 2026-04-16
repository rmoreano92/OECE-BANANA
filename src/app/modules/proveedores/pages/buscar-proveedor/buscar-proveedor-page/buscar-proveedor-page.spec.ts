import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BuscarProveedorPage } from './buscar-proveedor-page';

describe('BuscarProveedorPage', () => {
  let component: BuscarProveedorPage;
  let fixture: ComponentFixture<BuscarProveedorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarProveedorPage],
      providers: [provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarProveedorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
