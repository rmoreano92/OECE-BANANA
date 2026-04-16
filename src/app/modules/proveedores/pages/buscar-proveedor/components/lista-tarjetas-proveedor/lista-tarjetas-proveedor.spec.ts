import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaTarjetasProveedor } from './lista-tarjetas-proveedor';

describe('ListaTarjetasProveedor', () => {
  let component: ListaTarjetasProveedor;
  let fixture: ComponentFixture<ListaTarjetasProveedor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaTarjetasProveedor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaTarjetasProveedor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
